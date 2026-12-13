import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { brandTheme, kidsNightTheme, nightTheme } from '../theme';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

/** Home: The Mind brand look. School: mint-neon night. Student: pastel night. */
const isUnder = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);
const themeFor = (pathname: string) => {
  if (pathname === '/') return brandTheme;
  return isUnder(pathname, '/student') ? kidsNightTheme : nightTheme;
};

export function PageShell() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    // Links like "/#location" scroll to that section; other page changes start at the top.
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, key]);
  const page = <><SiteHeader /><Box component="main"><Outlet /></Box><SiteFooter /></>;
  return <ThemeProvider theme={themeFor(pathname)}><CssBaseline />{page}</ThemeProvider>;
}
