import { useState } from 'react';
import { Box, Button, Chip, Divider, IconButton, Stack, Typography, Alert, Avatar } from '@mui/material';
import { DashboardRounded, CalendarMonthRounded, LanguageRounded, LogoutRounded, OpenInNewRounded, EastRounded } from '@mui/icons-material';
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LogoMark } from '../../components/LogoMark';
import { ink as night } from '../../theme/moods';
import { useAdmin } from './AdminContext';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useAdmin();
  return <Button aria-label={t('language')} variant="outlined" size="small" startIcon={<LanguageRounded />} onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')} sx={{ minHeight: 40, px: 2, whiteSpace: 'nowrap' }}>{language === 'ar' ? 'English' : 'العربية'}</Button>;
}

export function AdminLayout() {
  const { user, logout, t, language } = useAdmin();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  if (!user) return <Navigate to="/admin/login" state={{ from: location.pathname + location.search }} replace />;
  const nav = [{ to: '/admin/menu', label: language === 'ar' ? 'إدارة المنيو' : 'Menu management', icon: <DashboardRounded /> }, { to: '/admin/boardgames', label: language === 'ar' ? 'ألعاب الطاولة' : 'Board games', icon: <DashboardRounded /> }, { to: '/admin/', label: t('overview'), icon: <DashboardRounded /> }, { to: '/admin/bookings', label: t('bookings'), icon: <CalendarMonthRounded /> }];
  const navItems = nav.map(item => <Button key={item.to} component={NavLink} to={item.to} end startIcon={item.icon} sx={{ justifyContent: 'flex-start', color: 'text.secondary', borderRadius: '5px 5px 12px 5px', px: 2, '&.active': { color: 'primary.main', bgcolor: night.neonTint }, '&:hover': { bgcolor: 'background.default' } }}>{item.label}</Button>);
  return <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
    <Box component="aside" sx={{ width: 252, flexShrink: 0, display: { xs: 'none', md: 'flex' }, flexDirection: 'column', position: 'sticky', top: 0, height: '100dvh', p: 3, bgcolor: 'background.paper', borderInlineEnd: `1px solid ${night.line}` }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 5 }}><LogoMark sx={{ width: 48 }} /><Box><Typography fontWeight={800} fontSize={21}>The Mind<span style={{ color: night.neon }}>.</span></Typography><Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1.2 }}>{t('workspace')}</Typography></Box></Stack>
      <Stack component="nav" aria-label={t('mobileNav')} spacing={1}>{navItems}</Stack>
      <Box sx={{ mt: 'auto', p: 2, border: `1px solid ${night.line}`, borderRadius: '5px 5px 12px 5px', bgcolor: 'background.default' }}><Typography color="primary" fontSize={12} fontWeight={800}>BOWLING · CAFE · GAMES</Typography><Typography variant="body2" sx={{ mt: 1, mb: 2 }}>{t('introChip')}</Typography><Button component={Link} to="/" size="small" endIcon={<OpenInNewRounded fontSize="small" />} sx={{ p: 0, minHeight: 30 }}>{t('backToSite')}</Button></Box>
    </Box>
    <Box sx={{ minWidth: 0, flex: 1 }}>
      <Box component="header" sx={{ borderBottom: `1px solid ${night.line}`, px: { xs: 2, lg: 5 }, py: 2, display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between', bgcolor: 'background.paper' }}>
        <Box><Typography sx={{ display: { xs: 'block', md: 'none' }, fontWeight: 800 }}>The Mind.</Typography><Typography sx={{ display: { xs: 'none', md: 'block' }, fontSize: 14, color: 'text.secondary' }}>{nav.find(item => item.to === location.pathname)?.label ?? t('overview')}</Typography></Box>
        <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 2 }}><LanguageSwitcher /><Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', sm: 'block' } }} /><Avatar sx={{ width: 36, height: 36, bgcolor: night.neonDeep, color: 'primary.main', display: { xs: 'none', sm: 'flex' } }}>{user.name.slice(0, 1)}</Avatar><Box sx={{ display: { xs: 'none', sm: 'block' } }}><Typography fontSize={13} fontWeight={700}>{user.name}</Typography><Typography variant="caption" color="text.secondary">{t(user.role)}</Typography></Box><IconButton aria-label={t('signOut')} disabled={busy} onClick={async () => { setBusy(true); setError(false); try { await logout(); } catch { setError(true); } finally { setBusy(false); } }}><LogoutRounded fontSize="small" /></IconButton></Stack>
      </Box>
      <Stack component="nav" aria-label={t('mobileNav')} direction="row" sx={{ display: { xs: 'flex', md: 'none' }, p: 1.5, gap: 1, borderBottom: `1px solid ${night.line}`, overflowX: 'auto' }}>{navItems}</Stack>
      {error && <Alert severity="error" sx={{ m: 2 }}>{t('connectionError')}</Alert>}
      <Box component="main" sx={{ p: { xs: 2, sm: 3, lg: 5 }, maxWidth: 1600, mx: 'auto' }}><Outlet /></Box>
      <Box sx={{ px: { xs: 2, lg: 5 }, pb: 3, display: 'flex', justifyContent: 'space-between', color: 'text.secondary' }}><Typography variant="caption">The Mind · Baghdad</Typography><Chip size="small" icon={<EastRounded />} label={t('baghdadTime')} sx={{ height: 26, fontSize: 10, bgcolor: 'transparent', border: 0 }} /></Box>
    </Box>
  </Box>;
}
