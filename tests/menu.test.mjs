import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import ts from 'typescript';
async function loadTs(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
const { menuFixture } = await loadTs('./fixtures/menu.ts');
const { parseMenuResponse, searchMenu, menuPrice, availabilityLabel } = await loadTs('../src/services/menuData.ts');
test('menu payload validation preserves API ordering and accepts intentional empty menus', () => {
  assert.equal(parseMenuResponse(menuFixture), menuFixture);
  assert.deepEqual(parseMenuResponse({ data: [], meta: { currency: 'IQD', category_count: 0, item_count: 0 } }).data, []);
  for (const invalid of [null, {}, { data: [] }, { data: null, meta: {} }]) assert.throws(() => parseMenuResponse(invalid));
  for (const patch of [{ price: '6750' }, { ingredients: null }, { available_now: 'yes' }, { category_id: 999 }]) {
    const body = structuredClone(menuFixture); Object.assign(body.data[0].items[0], patch);
    assert.throws(() => parseMenuResponse(body));
  }
  const duplicate = structuredClone(menuFixture); duplicate.data.push(duplicate.data[0]);
  assert.throws(() => parseMenuResponse(duplicate));
});
test('local menu search covers Arabic/English names, descriptions, ingredients and original codes', () => {
  for (const query of [' TEST-001 ', 'breakfast', 'فُطُور', 'بيض جبن', 'وصف تجريبي']) {
    assert.ok(searchMenu(menuFixture.data, query)[0].items.some(item => item.id === 1), query);
  }
  assert.equal(searchMenu(menuFixture.data, 'no-result').flatMap(category => category.items).length, 0);
  assert.equal(searchMenu(menuFixture.data, '').flatMap(category => category.items).length, 3);
  assert.equal(menuFixture.data[0].items.length, 2);
});
test('prices remain integer dinars and availability follows API flags without local clock assumptions', () => {
  assert.equal(menuPrice({ price: 6750, currency: 'IQD' }), '6,750 د.ع');
  assert.equal(availabilityLabel({ is_available: false, available_now: false }), 'نفد حالياً');
  assert.equal(availabilityLabel({ is_available: true, available_now: false }), 'غير متاح في هذا الوقت');
  assert.equal(availabilityLabel({ is_available: true, available_now: true }), 'متاح حالياً');
});

test('public service uses the shared body interceptor without cookies or changes to auth defaults', async () => {
  const asUrl = source => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
  let clientSource = await readFile(new URL('../src/services/axiosClient.ts', import.meta.url), 'utf8');
  clientSource = clientSource.replaceAll('import.meta.env', '({ DEV: true, PROD: false })').replace('"axios"', JSON.stringify(import.meta.resolve('axios')));
  const clientUrl = asUrl(ts.transpileModule(clientSource, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText);
  const helperSource = await readFile(new URL('../src/services/menuData.ts', import.meta.url), 'utf8');
  const helperUrl = asUrl(ts.transpileModule(helperSource, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText);
  let serviceSource = await readFile(new URL('../src/services/menu.ts', import.meta.url), 'utf8');
  serviceSource = serviceSource.replace("'./axiosClient'", JSON.stringify(clientUrl)).replace("'./menuData'", JSON.stringify(helperUrl));
  const serviceUrl = asUrl(ts.transpileModule(serviceSource, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText);
  const { axiosClient } = await import(clientUrl);
  const { fetchMenu } = await import(serviceUrl);
  const controller = new AbortController();
  let calls = 0;
  axiosClient.defaults.adapter = async config => {
    calls++;
    assert.equal(config.url, '/menu');
    assert.equal(config.withCredentials, false);
    assert.equal(config.timeout, 15000);
    assert.equal(config.signal, controller.signal);
    assert.match(config.baseURL, /^https?:\/\/.+\/api$/);
    return { data: menuFixture, status: 200, statusText: 'OK', config, headers: {} };
  };
  assert.deepEqual(await fetchMenu(controller.signal), menuFixture);
  assert.equal(calls, 1);
  assert.equal(axiosClient.defaults.withCredentials, true);
  // Outside the dev server, admin and public reads use the selected URL directly.
  for (const baseURL of ['http://local-backend.test/api', 'https://backend.example/api']) {
    axiosClient.defaults.baseURL = baseURL;
    for (const path of ['/menu', '/boardgames', '/admin/session', '/admin/menu/groups', '/admin/boardgames']) {
      axiosClient.defaults.adapter = async config => {
        assert.equal(config.baseURL, baseURL);
        assert.equal(axiosClient.getUri(config), baseURL + path);
        return { data: { ok: true }, status: 200, statusText: 'OK', config, headers: {} };
      };
      await axiosClient.get(path);
    }
  }
  controller.abort();
  await assert.rejects(fetchMenu(controller.signal));
  assert.equal(calls, 1);
});
