import { CloseRounded, MenuRounded } from '@mui/icons-material';
import { AppBar, Box, Button, Container, Drawer, IconButton, Stack, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';
import { Link as RouterLink, NavLink } from 'react-router-dom';
import { venueConfig } from '../config';

const nav = [
  { label: 'الرئيسية', to: '/' },
  { label: 'للمدارس', to: '/school' },
  { label: 'للطلاب', to: '/student' },
  { label: 'الموقع', to: '/#location' },
];

function Brand() {
  return (
    <Box component={RouterLink} to="/" sx={{ color: 'inherit', textDecoration: 'none', lineHeight: 1 }}>
      <Typography sx={{ fontWeight: 800, letterSpacing: '.16em', fontSize: '1.1rem' }}>{venueConfig.name.toUpperCase()}</Typography>
      <Typography sx={{ fontSize: '.6rem', letterSpacing: '.14em', mt: .5 }}>{venueConfig.tagline.toUpperCase()}</Typography>
    </Box>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <AppBar position="sticky" color="primary" elevation={0} className="no-print" sx={{ borderBottom: 1, borderColor: 'primary.main' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 72, md: 82 }, justifyContent: 'space-between', gap: 3 }}>
          <Brand />
          <Stack direction="row" spacing={.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {nav.map((item) => (
              <Button key={item.to} component={NavLink} to={item.to} color="inherit" sx={{ '&.active': { bgcolor: 'accent.purple' } }}>
                {item.label}
              </Button>
            ))}
          </Stack>
          <Button component={RouterLink} to="/school/book" variant="contained" sx={{ display: { xs: 'none', md: 'inline-flex' }, bgcolor: 'accent.orange', color: 'primary.main', '&:hover': { bgcolor: 'accent.yellow' } }}>
            احجز رحلة
          </Button>
          <IconButton onClick={() => setOpen(true)} color="inherit" aria-label="افتح القائمة" sx={{ display: { md: 'none' } }}><MenuRounded /></IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: 'min(86vw, 360px)', bgcolor: 'primary.main', color: 'primary.contrastText', p: 3 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}><Brand /><IconButton color="inherit" onClick={() => setOpen(false)} aria-label="اغلق القائمة"><CloseRounded /></IconButton></Box>
        <Stack spacing={1}>
          {nav.map((item) => <Button key={item.to} component={RouterLink} to={item.to} onClick={() => setOpen(false)} color="inherit" size="large">{item.label}</Button>)}
          <Button component={RouterLink} to="/school/book" onClick={() => setOpen(false)} variant="contained" sx={{ mt: 2, bgcolor: 'accent.orange', color: 'primary.main' }}>احجز رحلة</Button>
        </Stack>
      </Drawer>
    </AppBar>
  );
}
