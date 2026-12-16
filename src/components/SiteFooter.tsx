import { Instagram, LocationOnRounded, PhoneRounded } from '@mui/icons-material';
import { Box, Container, Divider, Link, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { ink as night } from '../theme/moods';
import { LogoMark } from './LogoMark';
import { SocialLinks } from './SocialLinks';

const external = { target: '_blank', rel: 'noreferrer' } as const;
const phoneHref = `tel:+${venueConfig.whatsappNumber}`;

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
  const line = night.line;
  return (
    <Box component="footer" className="no-print" sx={{ bgcolor: 'background.paper', color: 'text.primary', borderTop: `1px solid ${line}`, pt: { xs: 6, md: 8 }, pb: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr' }, gap: { xs: 5, md: 6 } }}>
          {/* Brand: glowing mark, one line about the place, round social buttons. */}
          <Box sx={{ gridColumn: { sm: '1 / -1', md: 'auto' } }}>
            <Box component={RouterLink} to="/" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, color: 'inherit', textDecoration: 'none', mb: 2 }}>
              <LogoMark label="The Mind" sx={{ height: 40 }} />
              <Typography sx={{ fontWeight: 800, fontSize: '1.3rem', letterSpacing: '.22em' }}>{venueConfig.name.toUpperCase()}</Typography>
            </Box>
            <Typography sx={{ color: 'text.secondary', maxWidth: 360, mb: 3 }}>مكان تلعب، تگعد، وتطلع منه بذكريات حلوة. ببغداد.<Box component="span" dir="ltr" sx={{ display: 'block', mt: .5 }}>Bowling · Board Games · Coffee</Box></Typography>
            <SocialLinks />
          </Box>

          <Column title="Quick Links">
            <Link component={RouterLink} to="/" sx={linkSx}>Home</Link>
            <Link component={RouterLink} to="/menu" sx={linkSx}>Menu</Link>
            <Link component={RouterLink} to="/boardgames" sx={linkSx}>ألعاب الطاولة</Link>
            <Link component={RouterLink} to="/bowling" sx={linkSx}>بولينج</Link>
            <Link component={RouterLink} to="/school" sx={linkSx}>School Trips</Link>
            <Link component={RouterLink} to="/school/book" sx={linkSx}>Book a Trip</Link>
            <Link component={RouterLink} to="/student" sx={linkSx}>Kids & Parents</Link>
          </Column>

          <Column title="Contact Us">
            <Link href={phoneHref} sx={{ ...linkSx, display: 'inline-flex', alignItems: 'center', gap: 1 }}><PhoneRounded fontSize="small" /><Box component="span" dir="ltr">{venueConfig.phoneDisplay}</Box></Link>
            <Link href={venueConfig.mapLink} {...external} sx={{ ...linkSx, display: 'inline-flex', alignItems: 'center', gap: 1 }}><LocationOnRounded fontSize="small" />{venueConfig.address}</Link>
            <Link href={venueConfig.social.instagram} {...external} sx={{ ...linkSx, display: 'inline-flex', alignItems: 'center', gap: 1 }}><Instagram fontSize="small" /><Box component="span" dir="ltr">{venueConfig.social.instagramHandle}</Box></Link>
          </Column>
        </Box>

        <Divider sx={{ borderColor: line, mt: { xs: 5, md: 7 }, mb: 3 }} />
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>© {new Date().getFullYear()} The Mind. All rights reserved.</Typography>
      </Container>
    </Box>
  );
}
