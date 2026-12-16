import { Instagram, LocationOnRounded, PhoneRounded } from '@mui/icons-material';
import { Box, Container, Link, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { ink as night } from '../theme/moods';
import { LogoMark } from './LogoMark';
import { SocialLinks } from './SocialLinks';

const external = { target: '_blank', rel: 'noreferrer' } as const;
const phoneHref = `tel:+${venueConfig.whatsappNumber}`;

const linkSx = { color: 'text.secondary', textDecoration: 'none', fontSize: '.9rem', lineHeight: 1.4, transition: 'color .2s ease', '&:hover, &:focus-visible': { color: 'primary.main' } } as const;
const iconLinkSx = { ...linkSx, display: 'inline-flex', alignItems: 'center', gap: .75, '& .MuiSvgIcon-root': { fontSize: '1rem' } } as const;

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box>
      <Typography sx={{ fontWeight: 800, fontSize: '.85rem', mb: 1, color: 'text.primary' }}>{title}</Typography>
      <Stack spacing={.6} alignItems="flex-start">{children}</Stack>
    </Box>
  );
}

export function SiteFooter() {
  const line = night.line;
  return (
    <Box component="footer" className="no-print" sx={{ bgcolor: 'background.paper', color: 'text.primary', borderTop: `1px solid ${line}`, pt: { xs: 3, md: 3.5 }, pb: 2 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.3fr 1.2fr 1fr' }, gap: { xs: 2, md: 4 }, alignItems: 'start' }}>
          {/* Brand: glowing mark, one line about the place, round social buttons. */}
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Box component={RouterLink} to="/" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'inherit', textDecoration: 'none', mb: 1 }}>
              <LogoMark label="The Mind" sx={{ height: 30 }} />
              <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '.2em' }}>{venueConfig.name.toUpperCase()}</Typography>
            </Box>
            <Typography sx={{ color: 'text.secondary', fontSize: '.9rem', maxWidth: 360, mb: 1.5 }}>مكان تلعب، تگعد، وتطلع منه بذكريات حلوة. ببغداد.<Box component="span" dir="ltr" sx={{ display: 'flex', justifyContent: 'flex-end' /* right edge of this LTR line, flush with the Arabic above */ }}>Bowling · Board Games · Coffee</Box></Typography>
            <SocialLinks compact />
          </Box>

          <Column title="Quick Links">
            <Link component={RouterLink} to="/menu" sx={linkSx}>Menu</Link>
            <Link component={RouterLink} to="/boardgames" sx={linkSx}>ألعاب الطاولة</Link>
            <Link component={RouterLink} to="/bowling" sx={linkSx}>بولينج</Link>
            <Link component={RouterLink} to="/school" sx={linkSx}>School Trips</Link>
          </Column>

          <Column title="Contact Us">
            <Link href={phoneHref} sx={iconLinkSx}><PhoneRounded /><Box component="span" dir="ltr">{venueConfig.phoneDisplay}</Box></Link>
            <Link href={venueConfig.mapLink} {...external} sx={iconLinkSx}><LocationOnRounded />{venueConfig.address}</Link>
            <Link href={venueConfig.social.instagram} {...external} sx={iconLinkSx}><Instagram /><Box component="span" dir="ltr">{venueConfig.social.instagramHandle}</Box></Link>
          </Column>
        </Box>

        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center', fontSize: '.78rem', borderTop: `1px solid ${line}`, mt: { xs: 2.5, md: 3 }, pt: 1.5 }}>© {new Date().getFullYear()} The Mind. All rights reserved.</Typography>
      </Container>
    </Box>
  );
}
