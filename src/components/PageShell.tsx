import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { nightTheme } from '../theme';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

/** Home and school-administration pages use the dark "night" look; student pages stay playful. */
const isNightRoute = (pathname: string) => pathname === '/' || pathname === '/school' || pathname.startsWith('/school/');

export function PageShell() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  const page = <><SiteHeader /><Box component="main"><Outlet /></Box><SiteFooter /></>;
  return isNightRoute(pathname)
    ? <ThemeProvider theme={nightTheme}><CssBaseline />{page}</ThemeProvider>
    : page;
}
