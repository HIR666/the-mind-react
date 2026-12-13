import { Instagram, LocationOnRounded, MenuBookRounded, PhoneRounded, WhatsApp } from '@mui/icons-material';
import { Box, Container, Divider, IconButton, Link, Stack, Tooltip, Typography, useTheme } from '@mui/material';
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { colors, night } from '../theme';
import { LogoMark } from './LogoMark';

const external = { target: '_blank', rel: 'noreferrer' } as const;
const phoneHref = `tel:+${venueConfig.whatsappNumber}`;

const socials = [
  { label: 'إنستغرام', href: venueConfig.social.instagram, icon: <Instagram /> },
  { label: 'واتساب', href: `https://wa.me/${venueConfig.whatsappNumber}`, icon: <WhatsApp /> },
  { label: 'المنيو', href: venueConfig.social.menu, icon: <MenuBookRounded /> },
  { label: 'الموقع على الخريطة', href: venueConfig.mapLink, icon: <LocationOnRounded /> },
];

const linkSx = { color: 'text.secondary', textDecoration: 'none', fontSize: '1rem', transition: 'color .2s ease', '&:hover, &:focus-visible': { color: 'primary.main' } } as const;

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box>
      <Typography sx={{ fontWeight: 800, fontSize: '1rem', mb: 2, color: 'text.primary' }}>{title}</Typography>
      <Stack spacing={1.5} alignItems="flex-start">{children}</Stack>
    </Box>
  );
}

export function SiteFooter() {
  const dark = useTheme().palette.mode === 'dark';
  const line = dark ? night.line : colors.inkSoft;
  return (
    <Box component="footer" className="no-print" sx={{ bgcolor: dark ? night.surface : colors.ink, color: dark ? night.text : colors.surface, borderTop: `1px solid ${line}`, pt: { xs: 6, md: 8 }, pb: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr' }, gap: { xs: 5, md: 6 } }}>
          {/* Brand: glowing mark, one line about the place, round social buttons. */}
          <Box sx={{ gridColumn: { sm: '1 / -1', md: 'auto' } }}>
            <Box component={RouterLink} to="/" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, color: 'inherit', textDecoration: 'none', mb: 2 }}>
              <LogoMark label="ذا مايند" sx={{ height: 40 }} />
              <Typography sx={{ fontWeight: 800, fontSize: '1.3rem', letterSpacing: '.22em' }}>{venueConfig.name.toUpperCase()}</Typography>
            </Box>
            <Typography sx={{ color: 'text.secondary', maxWidth: 360, mb: 3 }}>مكان للّعب، القعدة، وصناعة ذكريات حلوة ببغداد. بولينج، ألعاب طاولة، وكوفي.</Typography>
            <Stack direction="row" spacing={1.5}>
              {socials.map((s) => (
                <Tooltip key={s.label} title={s.label}>
                  <IconButton href={s.href} {...external} aria-label={s.label} sx={{ width: 48, height: 48, bgcolor: dark ? night.surfaceRaised : colors.inkSoft, color: 'text.primary', border: `1px solid ${line}`, transition: 'all .2s ease', '&:hover, &:focus-visible': { bgcolor: dark ? night.surfaceRaised : colors.inkSoft, color: 'primary.main', borderColor: 'primary.main', boxShadow: (t) => `0 0 16px ${t.palette.primary.main}55` } }}>
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Box>

          <Column title="روابط سريعة">
            <Link component={RouterLink} to="/" sx={linkSx}>الرئيسية</Link>
            <Link component={RouterLink} to="/school" sx={linkSx}>برنامج المدارس</Link>
            <Link component={RouterLink} to="/school/book" sx={linkSx}>احجز رحلة</Link>
            <Link component={RouterLink} to="/student" sx={linkSx}>صفحة الطلاب</Link>
          </Column>

          <Column title="تواصلوا ويانا">
            <Link href={phoneHref} sx={{ ...linkSx, display: 'inline-flex', alignItems: 'center', gap: 1 }}><PhoneRounded fontSize="small" /><Box component="span" dir="ltr">{venueConfig.phoneDisplay}</Box></Link>
            <Link href={venueConfig.mapLink} {...external} sx={{ ...linkSx, display: 'inline-flex', alignItems: 'center', gap: 1 }}><LocationOnRounded fontSize="small" />{venueConfig.address}</Link>
            <Link href={venueConfig.social.instagram} {...external} sx={{ ...linkSx, display: 'inline-flex', alignItems: 'center', gap: 1 }}><Instagram fontSize="small" /><Box component="span" dir="ltr">{venueConfig.social.instagramHandle}</Box></Link>
          </Column>
        </Box>

        <Divider sx={{ borderColor: line, mt: { xs: 5, md: 7 }, mb: 3 }} />
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>© {new Date().getFullYear()} The Mind. كل الحقوق محفوظة.</Typography>
      </Container>
    </Box>
  );
}
