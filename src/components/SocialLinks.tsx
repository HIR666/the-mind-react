import { Instagram, LocationOnRounded, MenuBookRounded, WhatsApp } from '@mui/icons-material';
import { IconButton, Stack, Tooltip } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { ink as night } from '../theme/moods';

const external = { target: '_blank', rel: 'noreferrer' } as const;

const socials = [
  { label: 'إنستغرام', href: venueConfig.social.instagram, icon: <Instagram /> },
  { label: 'واتساب', href: `https://wa.me/${venueConfig.whatsappNumber}`, icon: <WhatsApp /> },
  { label: 'المنيو', href: venueConfig.social.menu, icon: <MenuBookRounded /> },
  { label: 'الموقع على الخريطة', href: venueConfig.mapLink, icon: <LocationOnRounded /> },
];

interface SocialLinksProps {
  justify?: 'flex-start' | 'center';
  /** Called after a link is clicked, e.g. to close the mobile drawer. */
  onNavigate?: () => void;
}

/** Round social buttons (Instagram, WhatsApp, menu, map) that glow in the page accent; used in the footer and the mobile drawer. */
export function SocialLinks({ justify = 'flex-start', onNavigate }: SocialLinksProps) {
  const line = night.line;
  return (
    <Stack direction="row" spacing={1.5} sx={{ justifyContent: justify }}>
      {socials.map((s) => (
        <Tooltip key={s.label} title={s.label}>
          <IconButton {...(s.href === '/menu' ? { component: RouterLink, to: '/menu' } : { href: s.href, ...external })} aria-label={s.label} onClick={onNavigate} sx={{ width: 48, height: 48, bgcolor: 'background.paper', color: 'text.primary', border: `1px solid ${line}`, transition: 'all .2s ease', '&:hover, &:focus-visible': { bgcolor: 'background.paper', color: 'primary.main', borderColor: 'primary.main', boxShadow: 'var(--mind-glow)' } }}>
            {s.icon}
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  );
}
