import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const source = await readFile(new URL('../src/services/analytics.ts', import.meta.url), 'utf8');
function setup({ path = '/', stored, env = {}, referrer = '', storageBlocked = false } = {}) {
  const events = [];
  const scripts = [];
  const storage = new Map(stored ? [['the-mind-marketing-consent-v1', stored]] : []);
  const listeners = {};
  const window = {
    location: new URL(path, 'https://minders-cafe.com'),
    addEventListener: (name, callback) => { listeners[name] = callback; },
    dispatchEvent: () => {},
  };
  const context = vm.createContext({
    window, get location() { return window.location; }, URL, Event,
    document: { referrer, createElement: () => ({}), head: { appendChild: script => scripts.push(script) } },
    localStorage: {
      getItem: key => { if (storageBlocked) throw Error('blocked'); return storage.get(key) ?? null; },
      setItem: (key, value) => { if (storageBlocked) throw Error('blocked'); storage.set(key, value); },
    }, exports: {},
  });
  const config = { PROD: true, MODE: 'production', VITE_META_PIXEL_ID: '1733964941667497', ...env };
  const js = ts.transpileModule(source.replaceAll('import.meta.env', JSON.stringify(config)), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInContext(js, context);
  return {
    api: context.exports, events, scripts, storage, listeners, window,
    load() {
      const pixel = window.fbq;
      events.push(...pixel.queue);
      pixel.queue = [];
      pixel.callMethod = (...args) => events.push(args);
      scripts[0].onload();
    },
    go(path) { window.location = new URL(path, 'https://minders-cafe.com'); context.exports.trackPageView(); },
    named(name) { return events.filter(event => event[1] === name); },
  };
}
test('no script before explicit consent; one initialization and page visit across repeated calls', () => {
  const s = setup(); s.api.trackPageView(); s.api.initializePixel();
  assert.equal(s.scripts.length, 0);
  s.api.setMarketingConsent(false); assert.equal(s.scripts.length, 0);
  s.api.setMarketingConsent(true); s.api.initializePixel(); assert.equal(s.scripts.length, 1);
  s.load(); s.api.trackPageView(); s.api.setMarketingConsent(true);
  const initialization = s.events.filter(event => event[0] === 'init');
  assert.equal(initialization.length, 1); assert.equal(s.named('PageView').length, 1);
  assert.deepEqual(Array.from(initialization[0]), ['init', '1733964941667497']);
  assert.ok(s.events.some(e => e[0] === 'set' && e[1] === 'autoConfig' && e[2] === false));
  assert.equal(s.window.fbq.disablePushState, true);
  s.go('/menu'); s.go('/menu#location'); s.go('/bowling'); s.go('/boardgames'); s.go('/');
  assert.equal(s.named('PageView').length, 5);
  for (const event of ['ViewMenu', 'ViewBowling', 'ViewBoardGames']) assert.equal(s.named(event)[0][0], 'trackCustom');
  assert.equal(s.named('ViewContent').length, 5);
});
test('restricted URLs never load; initialized pixels revoke on restricted navigation', () => {
  for (const path of ['/admin', '/admin/login', '/student', '/student/permission', '/unknown', '/menu?email=test', '/#private']) {
    const s = setup({ path, stored: 'granted' }); s.api.trackPageView(); s.api.trackEvent('Lead');
    assert.equal(s.scripts.length, 0, path);
  }
  const s = setup({ stored: 'granted' }); s.api.trackPageView(); s.load();
  s.go('/admin/login'); const count = s.events.length;
  s.api.trackEvent('Contact'); s.api.trackCustomEvent('FindLocation');
  assert.equal(s.events.length, count);
  assert.ok(s.events.some(e => e[0] === 'consent' && e[1] === 'revoke'));
  s.go('/menu'); assert.equal(s.named('PageView').length, 2);
});
test('withdrawal clears delayed events, persists rejection and can be changed', () => {
  const s = setup(); s.api.setMarketingConsent(true);
  s.api.trackEvent('Contact', { contact_method: 'telephone' });
  s.api.setMarketingConsent(false); s.load();
  assert.equal(s.named('Contact').length, 0); assert.equal(s.named('PageView').length, 0);
  s.api.setMarketingConsent(true); assert.equal(s.named('PageView').length, 1);
  s.api.setMarketingConsent(false); const count = s.events.length;
  s.api.trackPageView(); assert.equal(s.events.length, count);
  assert.equal(s.api.getMarketingConsent(), false);
  assert.equal([...s.storage.values()][0], 'denied');
  s.storage.clear(); s.listeners.storage({ key: null }); assert.equal(s.api.getMarketingConsent(), null);
});
test('allowlisted event parameters cannot transmit form data; standard and custom commands differ', () => {
  const s = setup({ stored: 'granted' }); s.api.trackPageView(); s.load();
  s.api.trackEvent('Contact', { contact_method: 'whatsapp', branch: 'zayouna', email: 'private', content_name: 'private' });
  assert.equal(JSON.stringify(s.named('Contact')[0]), JSON.stringify(['track', 'Contact', { contact_method: 'whatsapp', branch: 'zayouna' }]));
  s.api.trackCustomEvent('FindLocation', { branch: 'zayouna' }); assert.equal(s.named('FindLocation')[0][0], 'trackCustom');
  s.api.trackEvent('Schedule'); s.api.trackCustomEvent('Unknown');
  assert.equal(s.named('Schedule').length, 0); assert.equal(s.named('Unknown').length, 0);
});
test('safe delayed actions flush only on their own page; success IDs deduplicate locally', () => {
  const s = setup({ path: '/school/book', stored: 'granted' });
  s.api.trackPageView(); s.api.trackBookingInquiry(42); s.api.trackBookingInquiry(42); s.load();
  assert.equal(s.named('Lead').length, 1);
  assert.ok(!JSON.stringify(s.events).includes('42'));
  const abandoned = setup({ stored: 'granted' }); abandoned.api.trackPageView(); abandoned.api.trackEvent('Contact');
  abandoned.go('/menu'); abandoned.load(); assert.equal(abandoned.named('Contact').length, 0);
});
test('disabled builds, missing ID, unsafe referrers, blocked storage/script and throwing SDK fail safely', () => {
  for (const env of [{ PROD: false }, { MODE: 'test' }, { VITE_META_PIXEL_ID: '' }]) {
    const s = setup({ stored: 'granted', env }); s.api.trackPageView(); assert.equal(s.scripts.length, 0);
  }
  const ref = setup({ stored: 'granted', referrer: 'https://minders-cafe.com/?token=secret' });
  ref.api.trackPageView(); assert.equal(ref.scripts.length, 0);
  const blocked = setup({ storageBlocked: true }); assert.doesNotThrow(() => blocked.api.setMarketingConsent(true));
  blocked.scripts[0].onerror(); assert.doesNotThrow(() => blocked.api.trackEvent('Contact'));
  const sdk = setup({ stored: 'granted' }); sdk.api.trackPageView(); sdk.load();
  sdk.window.fbq.callMethod = () => { throw Error('blocked'); };
  assert.doesNotThrow(() => sdk.api.trackEvent('Contact'));
});

const bookingSource = await readFile(new URL('../src/services/booking.ts', import.meta.url), 'utf8');
test('booking success emits Lead once; validation and network failures never emit conversions', async () => {
  const s = setup({ path: '/school/book', stored: 'granted' }); s.api.trackPageView(); s.load();
  let response = { id: 9, reference: 'TM-2026-0009', status: 'pending' };
  let failure;
  const context = vm.createContext({ exports: {}, require(name) {
    if (name === 'axios') return { isAxiosError: () => false };
    if (name === './analytics') return s.api;
    if (name === './axiosClient') return { axiosClient: { post: async () => { if (failure) throw failure; return response; } } };
    throw Error(name);
  } });
  vm.runInContext(ts.transpileModule(bookingSource, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, context);
  await context.exports.saveSchoolBooking({}); await context.exports.saveSchoolBooking({});
  assert.equal(s.named('Lead').length, 1);
  response = { id: 10, reference: 'invalid' };
  await assert.rejects(context.exports.saveSchoolBooking({}));
  failure = Error('network failure');
  await assert.rejects(context.exports.saveSchoolBooking({}));
  assert.equal(s.named('Lead').length, 1); assert.equal(s.named('Schedule').length, 0);
});
