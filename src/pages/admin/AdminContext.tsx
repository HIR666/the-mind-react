import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';
import { Box, Button, CircularProgress, CssBaseline, ThemeProvider, Typography, createTheme } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { getAdminSession, loginAdmin, logoutAdmin, type AdminUser } from '../../services/admin';
import { nightTheme } from '../../theme';
import { messages, type Language, type MessageKey } from './translations';

interface AdminContextValue {
  language: Language; setLanguage: (language: Language) => void; t: (key: MessageKey) => string;
  user: AdminUser | null; login: (email: string, password: string) => Promise<void>; logout: () => Promise<void>;
}
const AdminContext = createContext<AdminContextValue | null>(null);
// Shared by the admin route tree only.
// eslint-disable-next-line react-refresh/only-export-components
export function useAdmin() { const context = useContext(AdminContext); if (!context) throw new Error('Admin context missing'); return context; }

export function AdminArea({ children }: PropsWithChildren) {
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem('mind-admin-language') === 'en' ? 'en' : 'ar');
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const direction = language === 'ar' ? 'rtl' : 'ltr';
  const cache = useMemo(() => createCache({ key: `admin-${direction}`, stylisPlugins: direction === 'rtl' ? [prefixer, rtlPlugin] : [prefixer] }), [direction]);
  const theme = useMemo(() => createTheme(nightTheme, { direction }), [direction]);
  const t = (key: MessageKey) => messages[language][key];
  const load = () => { setLoading(true); setFailed(false); getAdminSession().then(setUser).catch(() => setFailed(true)).finally(() => setLoading(false)); };
  useEffect(() => { load(); const expired = () => setUser(null); window.addEventListener('mind:session-expired', expired); return () => window.removeEventListener('mind:session-expired', expired); }, []);
  useEffect(() => {
    localStorage.setItem('mind-admin-language', language);
    document.documentElement.lang = language === 'ar' ? 'ar-u-nu-latn' : 'en';
    document.documentElement.dir = direction;
    document.title = language === 'ar' ? 'ذا مايند | مساحة الفريق' : 'The Mind | Team workspace';
    return () => { document.documentElement.lang = 'ar-u-nu-latn'; document.documentElement.dir = 'rtl'; document.title = 'The Mind | ذا مايند'; };
  }, [language, direction]);
  return <AdminContext.Provider value={{ language, setLanguage, t, user, login: async (email, password) => { setUser(await loginAdmin(email, password)); }, logout: async () => { await logoutAdmin(); setUser(null); } }}>
    <CacheProvider value={cache}><ThemeProvider theme={theme}><CssBaseline /><Box dir={direction} sx={{ minHeight: '100dvh' }}>
      {loading || failed ? <Box sx={{ minHeight: '100dvh', display: 'grid', placeContent: 'center', textAlign: 'center', gap: 2, p: 3 }}>
        {loading ? <><CircularProgress sx={{ mx: 'auto' }} /><Typography>{t('loading')}</Typography></> : <><Typography>{t('connectionError')}</Typography><Button onClick={load} variant="outlined">{t('retry')}</Button></>}
      </Box> : children || <Outlet />}
    </Box></ThemeProvider></CacheProvider>
  </AdminContext.Provider>;
}
