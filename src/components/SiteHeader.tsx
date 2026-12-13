import { CloseRounded, MenuRounded } from '@mui/icons-material';
import { AppBar, Box, Button, Container, Divider, Drawer, IconButton, Link, Stack, Toolbar, Typography, useTheme, type Theme } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { borders, colors, fonts, night, shadows } from '../theme';
import { LogoMark } from './LogoMark';
import { SocialLinks } from './SocialLinks';

const nav = [
  { label: 'الرئيسية', to: '/', end: true },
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
    '&.active': { bgcolor: 'primary.main', color: night.bg, boxShadow: (t: Theme) => `0 0 24px ${t.palette.primary.main}73` },
  },
} as const;

/** Drawer links: full width, centered, a touch larger than the desktop pills. */
const drawerLinkSx = { justifyContent: 'center', textAlign: 'center', fontSize: '1.15rem' } as const;

function Brand({ dark }: { dark: boolean }) {
  return (
    <Box component={RouterLink} to="/" sx={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 1.25 }}>
      {/* The mark itself in the page accent, glowing like the buttons. */}
      <LogoMark sx={{ height: { xs: 30, md: 36 } }} />
      <Box sx={{ lineHeight: 1 }}>
        <Typography sx={{ fontFamily: dark ? fonts.body : fonts.display, fontWeight: 800, fontSize: { xs: '1.15rem', md: '1.3rem' }, lineHeight: 1, letterSpacing: dark ? '.22em' : '.04em' }}>{venueConfig.name.toUpperCase()}</Typography>
        <Typography sx={{ fontSize: '.62rem', letterSpacing: '.14em', color: dark ? 'primary.main' : 'text.secondary', mt: .5, fontWeight: 700 }}>{venueConfig.tagline.toUpperCase()}</Typography>
      </Box>
    </Box>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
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
          ? { width: 'min(86vw, 360px)', bgcolor: night.surface, color: night.text, px: 3, py: 3, display: 'flex', flexDirection: 'column', borderInlineEnd: `1px solid ${night.line}` }
          : { width: 'min(86vw, 360px)', bgcolor: colors.paper, color: colors.ink, px: 3, py: 3, display: 'flex', flexDirection: 'column', borderInlineEnd: borders.thick } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}><Brand dark={dark} /><IconButton onClick={() => setOpen(false)} aria-label="اغلق القائمة" sx={{ color: 'inherit' }}><CloseRounded /></IconButton></Box>
        {/* Centered links and CTA, then the same social buttons as the footer, then a quiet contact line. */}
        <Stack spacing={1}>
          {nav.map((item) => <Button key={item.to} component={NavLink} to={item.to} end={item.end} onClick={close} size="large" fullWidth sx={{ ...pill, ...drawerLinkSx }}>{item.label}</Button>)}
          <Button component={RouterLink} to="/#location" onClick={close} size="large" fullWidth sx={{ ...pill, ...drawerLinkSx }}>الموقع</Button>
        </Stack>
        <Button component={RouterLink} to="/school/book" onClick={close} variant="contained" fullWidth sx={{ mt: 2, ...ctaSx }}>احجز رحلة</Button>
        <Divider sx={{ my: 3, borderColor: dark ? night.line : colors.divider }} />
        <Typography sx={{ textAlign: 'center', color: 'text.secondary', fontSize: '.8rem', fontWeight: 800, letterSpacing: '.22em', mb: 1.5 }}>تابعونا</Typography>
        <SocialLinks justify="center" onNavigate={close} />
        <Typography component="div" sx={{ textAlign: 'center', color: 'text.secondary', fontSize: '.85rem', mt: 2, lineHeight: 1.8 }}>
          <Link href={`tel:+${venueConfig.whatsappNumber}`} dir="ltr" sx={{ color: 'inherit', textDecoration: 'none', '&:hover, &:focus-visible': { color: 'primary.main' } }}>{venueConfig.phoneDisplay}</Link>
          <Box>{venueConfig.address}</Box>
        </Typography>
      </Drawer>
    </AppBar>
  );
}
