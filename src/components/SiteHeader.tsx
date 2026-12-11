import { CloseRounded, MenuRounded } from '@mui/icons-material';
import { AppBar, Box, Button, Container, Drawer, IconButton, Stack, Toolbar, Typography, useTheme } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { borders, colors, fonts, night, shadows } from '../theme';
import logo from '../assets/logo.png';

const nav = [
  { label: 'الرئيسية', to: '/', end: true },
  { label: 'للمدارس', to: '/school' },
  { label: 'للطلاب', to: '/student' },
];

// Playful (light) and night (dark, school pages) looks for the nav pills.
const navSx = {
  light: {
    color: colors.ink,
    px: 2.2,
    minHeight: 42,
    border: '2px solid transparent',
    '&:hover': { bgcolor: 'accent.yellowSoft', borderColor: colors.ink },
    '&.active': { bgcolor: 'accent.yellow', borderColor: colors.ink, boxShadow: shadows.popSmall },
  },
  dark: {
    color: night.textMuted,
    px: 2.2,
    minHeight: 40,
    '&:hover': { color: night.text, bgcolor: night.surfaceRaised },
    '&.active': { bgcolor: night.neon, color: night.bg, boxShadow: night.glow },
  },
} as const;

function Brand({ dark }: { dark: boolean }) {
  return (
    <Box component={RouterLink} to="/" sx={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <Box
        sx={dark
          ? { bgcolor: night.text, borderRadius: 2.5, p: .5, display: 'grid', placeItems: 'center' }
          : { bgcolor: 'accent.mint', border: borders.thin, borderRadius: 3, p: .6, display: 'grid', placeItems: 'center', boxShadow: shadows.popSmall, transform: 'rotate(-4deg)' }}
      >
        <Box component="img" src={logo} alt="" sx={{ height: { xs: 28, md: dark ? 32 : 36 }, display: 'block' }} />
      </Box>
      <Box sx={{ lineHeight: 1 }}>
        <Typography sx={{ fontFamily: dark ? fonts.body : fonts.display, fontWeight: 800, fontSize: { xs: '1.15rem', md: '1.3rem' }, lineHeight: 1, letterSpacing: dark ? '.22em' : '.04em' }}>{venueConfig.name.toUpperCase()}</Typography>
        <Typography sx={{ fontSize: '.62rem', letterSpacing: '.14em', color: dark ? night.neon : 'text.secondary', mt: .5, fontWeight: 700 }}>{venueConfig.tagline.toUpperCase()}</Typography>
      </Box>
    </Box>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const dark = useTheme().palette.mode === 'dark';
  const pill = dark ? navSx.dark : navSx.light;
  const ctaSx = dark ? {} : { bgcolor: 'accent.orange', color: colors.ink, '&:hover': { bgcolor: 'accent.yellow' } };
  const barSx = dark
    ? { bgcolor: `${night.bg}E6`, backdropFilter: 'blur(12px)', color: night.text, borderBottom: `1px solid ${night.line}` }
    : { bgcolor: colors.paper, color: colors.ink, borderBottom: borders.thick };

  return (
    <AppBar position="sticky" elevation={0} className="no-print" sx={barSx}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 70, md: 80 }, justifyContent: 'space-between', gap: 3 }}>
          <Brand dark={dark} />
          <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {nav.map((item) => (
              <Button key={item.to} component={NavLink} to={item.to} end={item.end} sx={pill}>{item.label}</Button>
            ))}
            <Button component={RouterLink} to="/#location" sx={pill}>الموقع</Button>
          </Stack>
          <Button component={RouterLink} to="/school/book" variant="contained" sx={{ display: { xs: 'none', md: 'inline-flex' }, ...ctaSx }}>
            احجز رحلة
          </Button>
          <IconButton
            onClick={() => setOpen(true)}
            aria-label="افتح القائمة"
            sx={dark
              ? { display: { md: 'none' }, color: night.text, border: `1px solid ${night.line}` }
              : { display: { md: 'none' }, color: colors.ink, border: borders.thin, boxShadow: shadows.popSmall, bgcolor: 'accent.yellow', '&:hover': { bgcolor: 'accent.yellow' } }}
          >
            <MenuRounded />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: dark
          ? { width: 'min(86vw, 360px)', bgcolor: night.surface, color: night.text, p: 3, borderInlineEnd: `1px solid ${night.line}` }
          : { width: 'min(86vw, 360px)', bgcolor: colors.paper, color: colors.ink, p: 3, borderInlineEnd: borders.thick } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}><Brand dark={dark} /><IconButton onClick={() => setOpen(false)} aria-label="اغلق القائمة" sx={{ color: 'inherit' }}><CloseRounded /></IconButton></Box>
        <Stack spacing={1.25}>
          {nav.map((item) => <Button key={item.to} component={NavLink} to={item.to} end={item.end} onClick={() => setOpen(false)} size="large" sx={{ ...pill, justifyContent: 'flex-start', fontSize: '1.15rem' }}>{item.label}</Button>)}
          <Button component={RouterLink} to="/#location" onClick={() => setOpen(false)} size="large" sx={{ ...pill, justifyContent: 'flex-start', fontSize: '1.15rem' }}>الموقع</Button>
          <Button component={RouterLink} to="/school/book" onClick={() => setOpen(false)} variant="contained" sx={{ mt: 2, ...ctaSx }}>احجز رحلة</Button>
        </Stack>
      </Drawer>
    </AppBar>
  );
}
