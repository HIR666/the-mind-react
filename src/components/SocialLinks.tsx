import { Instagram, LocationOnRounded, MenuBookRounded, WhatsApp } from '@mui/icons-material';
import { IconButton, Stack, Tooltip, useTheme } from '@mui/material';
import { venueConfig } from '../config';
import { colors, night } from '../theme';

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
  const dark = useTheme().palette.mode === 'dark';
  const line = dark ? night.line : colors.inkSoft;
  return (
    <Stack direction="row" spacing={1.5} sx={{ justifyContent: justify }}>
      {socials.map((s) => (
        <Tooltip key={s.label} title={s.label}>
          <IconButton href={s.href} {...external} aria-label={s.label} onClick={onNavigate} sx={{ width: 48, height: 48, bgcolor: dark ? night.surfaceRaised : colors.inkSoft, color: 'text.primary', border: `1px solid ${line}`, transition: 'all .2s ease', '&:hover, &:focus-visible': { bgcolor: dark ? night.surfaceRaised : colors.inkSoft, color: 'primary.main', borderColor: 'primary.main', boxShadow: (t) => `0 0 16px ${t.palette.primary.main}55` } }}>
            {s.icon}
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  );
}
