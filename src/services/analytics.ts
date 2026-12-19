/** Explicit, consent-gated Meta Pixel. No form values or arbitrary URLs enter this API. */
type Parameters = Record<string, string>;
type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
};
declare global {
  interface Window { fbq?: Pixel; _fbq?: Pixel }
}

const consentKey = 'the-mind-marketing-consent-v1';
const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();
const enabled = import.meta.env.PROD && import.meta.env.MODE === 'production' && /^\d+$/.test(pixelId ?? '')
  && ['minders-cafe.com', 'www.minders-cafe.com'].includes(window.location.hostname);
const pages: Record<string, [string, string, string?]> = {
  '/': ['The Mind', 'venue'],
  '/menu': ['Cafe menu', 'menu', 'ViewMenu'],
  '/bowling': ['Bowling', 'bowling', 'ViewBowling'],
  '/boardgames': ['Board games', 'board_games', 'ViewBoardGames'],
  '/school': ['School trips', 'school_trips'],
  '/schools': ['School trips', 'school_trips'],
  '/school/program': ['School program', 'school_trips'],
  '/school/book': ['School inquiry', 'school_trips'],
};
let consent: boolean | null = readConsent();
let initialized = false;
let ready = false;
let granted = false;
let lastPage = '';
const inquiries = new Set<number>();
let pending: { path: string; command: string; event: string; parameters: Parameters }[] = [];

function readConsent(): boolean | null {
  try {
    const value = localStorage.getItem(consentKey);
    return value === 'granted' ? true : value === 'denied' ? false : null;
  } catch { return null; }
}
export const getMarketingConsent = () => consent;

function safeUrl(url: URL): boolean {
  return !!pages[url.pathname] && !url.search && (!url.hash || ['#location', '#main-content'].includes(url.hash));
}
function eligible(): boolean {
  // Meta includes the document referrer itself. Fail closed if it contains URL data.
  try {
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.search || referrer.hash || (referrer.origin === location.origin && !pages[referrer.pathname])) return false;
    }
    return enabled && consent === true && safeUrl(new URL(window.location.href));
  } catch { return false; }
}
function command(...args: unknown[]) {
  try { window.fbq?.(...args); } catch { /* Blockers must never affect the site. */ }
}
function suspend() {
  if (initialized && granted) command('consent', 'revoke');
  granted = false;
  lastPage = '';
  pending = [];
}

export function initializePixel(): boolean {
  if (!eligible()) { suspend(); return false; }
  if (!initialized) {
    try {
      // Official Meta queue/bootstrap, with automatic SPA events disabled.
      const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      } as Pixel;
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.disablePushState = true;
      // Do not attach to an uncontrolled second integration.
      if (window.fbq) return false;
      window.fbq = window._fbq = fbq;
      command('consent', 'revoke');
      command('set', 'autoConfig', false, pixelId);
      command('init', pixelId); // Deliberately no advanced matching data.
      initialized = true;
      const script = document.createElement('script');
      script.id = 'mind-meta-pixel';
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      script.onload = () => {
        ready = true;
        trackPageView();
        const events = pending;
        pending = [];
        if (eligible()) for (const event of events) {
          if (event.path === location.pathname) command(event.command, event.event, event.parameters);
        }
      };
      script.onerror = () => { ready = false; suspend(); };
      document.head.appendChild(script);
    } catch { suspend(); return false; }
  }
  if (!ready) return false;
  if (!granted) { command('consent', 'grant'); granted = true; }
  return true;
}

export function trackPageView() {
  pending = pending.filter(event => event.path === location.pathname);
  if (!initializePixel()) return;
  const path = location.pathname === '/schools' ? '/school' : location.pathname;
  if (path === lastPage) return;
  lastPage = path;
  command('track', 'PageView');
  const [content_name, content_category, custom] = pages[location.pathname];
  trackEvent('ViewContent', { content_name, content_category });
  if (custom) trackCustomEvent(custom, { content_name, content_category });
}

const parameterValues: Record<string, readonly string[]> = {
  content_name: Object.values(pages).map(page => page[0]),
  content_category: Object.values(pages).map(page => page[1]),
  contact_method: ['telephone', 'whatsapp'],
  branch: ['zayouna'],
};
function safeParameters(parameters: Parameters): Parameters {
  return Object.fromEntries(Object.entries(parameters).filter(([key, value]) => parameterValues[key]?.includes(value)));
}
export function trackEvent(eventName: string, parameters: Parameters = {}) {
  if (!['ViewContent', 'Contact', 'Lead'].includes(eventName)) return;
  sendEvent('track', eventName, parameters);
}
export function trackCustomEvent(eventName: string, parameters: Parameters = {}) {
  if (!['ViewMenu', 'ViewBowling', 'ViewBoardGames', 'FindLocation'].includes(eventName)) return;
  sendEvent('trackCustom', eventName, parameters);
}
function sendEvent(method: string, event: string, parameters: Parameters) {
  const safe = safeParameters(parameters);
  if (initializePixel()) command(method, event, safe);
  else if (eligible() && initialized && pending.length < 20) {
    pending.push({ path: location.pathname, command: method, event, parameters: safe });
  }
}
/** Called only after the booking API validates a successful inquiry response. */
export function trackBookingInquiry(id: number) {
  if (!Number.isSafeInteger(id) || inquiries.has(id) || location.pathname !== '/school/book' || !eligible()) return;
  inquiries.add(id); // Local deduplication only; never transmit booking identifiers.
  trackEvent('Lead', { content_name: 'School inquiry', content_category: 'school_trips', branch: 'zayouna' });
}
export function setMarketingConsent(allowed: boolean) {
  consent = allowed;
  try { localStorage.setItem(consentKey, allowed ? 'granted' : 'denied'); } catch { /* Session-only preference. */ }
  if (allowed) trackPageView();
  else suspend();
  window.dispatchEvent(new Event('mind:marketing-consent'));
}
window.addEventListener('storage', (event) => {
  if (event.key !== consentKey && event.key !== null) return;
  consent = readConsent();
  if (consent === true) trackPageView(); else suspend();
  window.dispatchEvent(new Event('mind:marketing-consent'));
});
