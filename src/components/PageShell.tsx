import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { mindThemes } from '../theme/theme';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MarketingConsent } from './MarketingConsent';
import { trackEvent, trackCustomEvent } from '../services/analytics';
import { venueConfig } from '../config';
import type { MouseEvent } from 'react';

// One delegated handler covers shared header/footer and page links without nested events.
function trackPublicLink(event: MouseEvent<HTMLElement>) {
  if (event.defaultPrevented || !(event.target instanceof Element)) return;
  const href = event.target.closest('a')?.getAttribute('href');
  if (href === `tel:+${venueConfig.whatsappNumber}`) trackEvent('Contact', { contact_method: 'telephone', branch: 'zayouna' });
  else if (href === `https://wa.me/${venueConfig.whatsappNumber}`) trackEvent('Contact', { contact_method: 'whatsapp', branch: 'zayouna' });
  else if (href === venueConfig.mapLink) trackCustomEvent('FindLocation', { branch: 'zayouna' });
}

/** Home: The Mind brand look. School: mint-neon night. Student: pastel night. */
const isUnder = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);
const themeFor = (pathname: string) => {
  if (isUnder(pathname, '/bowling')) return mindThemes.bowling;
  if (isUnder(pathname, '/boardgames') || isUnder(pathname, '/student')) return mindThemes.boardgames;
  return mindThemes.cafe;
};

export function PageShell() {
  const { pathname, hash, key } = useLocation();
  // Meta Pixel: index.html sends the first PageView; send one more on each in-app page change.
  const trackedPath = useRef(pathname);
  useEffect(() => {
    if (trackedPath.current === pathname) return;
    trackedPath.current = pathname;
    (window as Window & { fbq?: (...args: unknown[]) => void }).fbq?.('track', 'PageView');
  }, [pathname]);
  useEffect(() => {
    const titles: Record<string, string> = { '/': 'ذا مايند | قهوة، ألعاب طاولة وبولينج', '/menu': 'المنيو | ذا مايند', '/boardgames': 'ألعاب الطاولة | ذا مايند', '/bowling': 'بولينج | ذا مايند', '/school': 'برنامج المدارس | ذا مايند', '/school/program': 'برنامج صباح الصف | ذا مايند', '/school/book': 'احجز رحلة | ذا مايند', '/student': 'صفحة الطلاب | ذا مايند', '/student/day': 'يومنا خطوة خطوة | ذا مايند', '/student/permission': 'موافقة ولي الأمر | ذا مايند' };
    document.title = titles[pathname === '/schools' ? '/school' : pathname] ?? 'الصفحة غير موجودة | ذا مايند';
    document.querySelector('meta[name="description"]')?.setAttribute('content', pathname === '/menu' ? 'منيو ذا مايند: تصفّحوا الأصناف والمشروبات والأسعار والمكوّنات وأوقات التقديم.' : pathname === '/boardgames' ? 'دليل تجريبي لألعاب الطاولة: ابحثوا بالاسم واختاروا حسب التصنيف وعدد اللاعبين والمدة. القائمة لا تمثّل مخزون المقهى.' : 'ذا مايند في زيونة، بغداد. قهوة، ألعاب طاولة، بولينج وبرنامج رحلات المدارس.');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeFor(pathname).mind.canvas);
  }, [pathname]);
  useEffect(() => {
    // Links like "/#location" scroll to that section; other page changes start at the top.
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, key]);
  const page = <Box onClick={trackPublicLink} onAuxClick={(event) => { if (event.button === 1) trackPublicLink(event); }} sx={{ '--mind-header-height': { xs: '73px', lg: '91px' } }}><SiteHeader /><Box component="main" id="main-content" tabIndex={-1}><Outlet /></Box><SiteFooter /><MarketingConsent /></Box>;
  return <ThemeProvider theme={themeFor(pathname)}><CssBaseline />{page}</ThemeProvider>;
}
