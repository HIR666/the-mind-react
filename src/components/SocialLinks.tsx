import { Instagram, LocationOnRounded, MenuBookRounded, WhatsApp } from '@mui/icons-material';
import { IconButton, Stack, Tooltip } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { ink as night } from '../theme/moods';

const external = { target: '_blank', rel: 'noreferrer' } as const;

const socials = [
  { label: 'إنستغرام', href: venueConfig.social.instagram, icon: <Instagram /> },
  { label: 'واتساب', href: `https://wa.me/${venueConfig.whatsappNumber}`, icon: <WhatsApp /> },
  { label: 'Menu', href: venueConfig.social.menu, icon: <MenuBookRounded /> },
  { label: 'Map', href: venueConfig.mapLink, icon: <LocationOnRounded /> },
];

interface SocialLinksProps {
  justify?: 'flex-start' | 'center';
  /** Called after a link is clicked, e.g. to close the mobile drawer. */
  onNavigate?: () => void;
  /** Smaller buttons, for the footer. */
  compact?: boolean;
}

/** Round social buttons (Instagram, WhatsApp, menu, map) that glow in the page accent; used in the footer and the mobile drawer. */
export function SocialLinks({ justify = 'flex-start', onNavigate, compact = false }: SocialLinksProps) {
  const line = night.line;
  const size = compact ? 38 : 48;
  return (
    <Stack direction="row" spacing={compact ? 1 : 1.5} sx={{ justifyContent: justify, '& .MuiSvgIcon-root': compact ? { fontSize: '1.2rem' } : {} }}>
      {socials.map((s) => (
        <Tooltip key={s.label} title={s.label}>
          <IconButton {...(s.href === '/menu' ? { component: RouterLink, to: '/menu' } : { href: s.href, ...external })} aria-label={s.label} onClick={onNavigate} sx={{ width: size, height: size, bgcolor: 'background.paper', color: 'text.primary', border: `1px solid ${line}`, transition: 'all .2s ease', '&:hover, &:focus-visible': { bgcolor: 'background.paper', color: 'primary.main', borderColor: 'primary.main', boxShadow: 'var(--mind-glow)' } }}>
            {s.icon}
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  );
}
