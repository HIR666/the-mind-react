import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, CircularProgress, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { ArrowForwardRounded, LockOutlined, VisibilityOffOutlined, VisibilityOutlined, CalendarMonthRounded, CheckCircleOutlineRounded } from '@mui/icons-material';
import { Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import { LogoMark } from '../../components/LogoMark';
import { ink as night } from '../../theme/moods';
import { useAdmin } from './AdminContext';
import { LanguageSwitcher } from './AdminLayout';

export function AdminLoginPage() {
  const { user, login, t, language } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (user) return <Navigate to="/admin/" replace />;
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError('');
    try { await login(email.trim(), password); const from = (location.state as { from?: string } | null)?.from; navigate(from?.startsWith('/admin/') && from !== '/admin/login' ? from : '/admin/', { replace: true }); }
    catch (error) { setError(isAxiosError(error) && error.response?.status === 429 ? 'rateLimited' : isAxiosError(error) && error.response?.status === 422 ? 'invalidLogin' : 'connectionError'); }
    finally { setBusy(false); }
  };
  return <Box sx={{ minHeight: '100dvh', p: { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column' }}>
    <Stack direction="row" justifyContent="space-between" alignItems="center"><Stack direction="row" spacing={1.5} alignItems="center" component={Link} to="/" sx={{ textDecoration: 'none', color: 'text.primary' }}><LogoMark sx={{ width: 50 }} /><Typography fontWeight={800}>The Mind.</Typography></Stack><LanguageSwitcher /></Stack>
    <Box sx={{ width: '100%', maxWidth: 1100, mx: 'auto', flex: 1, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'center', gap: { xs: 3, md: 10 }, py: 6 }}>
      <Box sx={{ display: { xs: 'none', md: 'block' } }}><Typography color="primary" fontSize={12} fontWeight={800} sx={{ letterSpacing: 2, mb: 3 }}>{t('workspace')}</Typography><Typography component="h1" variant="h3" sx={{ lineHeight: 1.4, maxWidth: 500 }}>{t('loginIntro')}</Typography><Typography color="text.secondary" sx={{ mt: 3, maxWidth: 420 }}>{t('loginBody')}</Typography>
        <Box sx={{ mt: 5, p: 3, borderRadius: '5px 5px 12px 5px', border: `1px solid ${night.line}`, background: `linear-gradient(135deg, color-mix(in srgb, ${night.neonDeep} 40%, transparent), ${night.surface})`, maxWidth: 380 }}><CalendarMonthRounded sx={{ color: 'primary.main', fontSize: 36 }} /><Typography sx={{ mt: 2, fontWeight: 700 }}>{t('introChip')}</Typography><Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2, color: 'text.secondary' }}><CheckCircleOutlineRounded sx={{ fontSize: 16, color: 'primary.main' }} /><Typography variant="body2">{t('loginSubtitle')}</Typography></Stack></Box>
      </Box>
      <Box component="form" onSubmit={submit} sx={{ p: { xs: 3, sm: 5 }, bgcolor: 'background.paper', border: `1px solid ${night.line}`, borderRadius: '5px 5px 12px 5px', width: '100%', maxWidth: 480, mx: 'auto', boxShadow: night.cardShadow }}>
        <Box sx={{ width: 48, height: 48, borderRadius: '5px 5px 12px 5px', bgcolor: night.neonTint, color: 'primary.main', display: 'grid', placeItems: 'center', mb: 3 }}><LockOutlined /></Box>
        <Typography component="h1" variant="h4">{t('loginTitle')}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1, mb: 4 }}>{t('loginSubtitle')}</Typography>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{t(error as 'invalidLogin' | 'rateLimited' | 'connectionError')}</Alert>}
        <Stack spacing={3}><TextField label={t('email')} type="email" autoComplete="username" name="email" required value={email} onChange={event => setEmail(event.target.value)} slotProps={{ inputLabel: { shrink: true }, htmlInput: { dir: 'ltr' } }} placeholder="you@themind.com" />
          <TextField label={t('password')} type={show ? 'text' : 'password'} autoComplete="current-password" name="password" required value={password} onChange={event => setPassword(event.target.value)} slotProps={{ inputLabel: { shrink: true }, htmlInput: { dir: 'ltr' }, input: { endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShow(!show)} aria-label={t(show ? 'hidePassword' : 'showPassword')}>{show ? <VisibilityOffOutlined /> : <VisibilityOutlined />}</IconButton></InputAdornment> } }} />
          <Button type="submit" variant="contained" fullWidth disabled={busy} endIcon={busy ? <CircularProgress size={18} color="inherit" /> : <ArrowForwardRounded sx={{ transform: language === 'ar' ? 'rotate(180deg)' : undefined }} />}>{t(busy ? 'signingIn' : 'signIn')}</Button>
        </Stack><Typography color="text.secondary" variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 3 }}>{t('staffOnly')}</Typography>
      </Box>
    </Box><Typography textAlign="center" variant="caption" color="text.secondary">The Mind · Bowling, Cafe & Games · Baghdad</Typography>
  </Box>;
}
