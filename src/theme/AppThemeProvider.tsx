import { useMemo, type PropsWithChildren } from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';

export function AppThemeProvider({ children }: PropsWithChildren) {
  const cache = useMemo(
    () => createCache({ key: 'mui-rtl', stylisPlugins: [prefixer, rtlPlugin] }),
    [],
  );

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
