import { Box, Typography, useTheme } from '@mui/material';
import type { ReactNode } from 'react';
import { night, radiusPx } from '../theme';

/** Small accent label above a heading, e.g. "الفكرة". Uses the page's accent colour. */
export function NeonEyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return <Typography sx={{ color: color ?? 'primary.main', fontWeight: 800, fontSize: '.95rem', mb: 1 }}>{children}</Typography>;
}

interface NightCardProps {
  icon: ReactNode;
  title: string;
  body: string;
  /** Accent for the icon tile and hover border; defaults to the theme accent. */
  tone?: string;
  /** Small tag above the title, e.g. "LEVEL 1". */
  tag?: string;
}

/** Dark card with a tinted icon tile, used on the night-style pages. */
export function NightCard({ icon, title, body, tone, tag }: NightCardProps) {
  const theme = useTheme();
  const accent = tone ?? theme.palette.primary.main;
  return (
    <Box sx={{ height: '100%', bgcolor: night.surface, border: `1px solid ${night.line}`, borderTop: tone ? `3px solid ${accent}` : `1px solid ${night.line}`, borderRadius: radiusPx.lg, p: { xs: 2.5, md: 3 }, transition: 'border-color .2s ease, transform .2s ease', '&:hover': { borderColor: `${accent}88`, transform: 'translateY(-3px)' } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Box aria-hidden sx={{ width: 52, height: 52, borderRadius: radiusPx.md, bgcolor: `${accent}1F`, border: `1px solid ${accent}55`, display: 'grid', placeItems: 'center', fontSize: '1.6rem' }}>{icon}</Box>
        {tag && <Box sx={{ bgcolor: `${accent}26`, color: accent, borderRadius: radiusPx.pill, px: 1.4, py: .3, fontSize: '.72rem', fontWeight: 800, letterSpacing: '.06em' }} dir="ltr">{tag}</Box>}
      </Box>
      <Typography variant="h6" sx={{ mb: .5 }}>{title}</Typography>
      <Typography sx={{ color: 'text.secondary', fontSize: '.95rem' }}>{body}</Typography>
    </Box>
  );
}

/** Heading block for night-style sections: optional accent eyebrow, title, muted subtitle. */
export function NightSectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <Box sx={{ mb: { xs: 3, md: 4 } }}>
      {eyebrow && <NeonEyebrow>{eyebrow}</NeonEyebrow>}
      <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' } }}>{title}</Typography>
      {subtitle && <Typography sx={{ fontWeight: 700, mt: 1, color: 'text.secondary' }}>{subtitle}</Typography>}
    </Box>
  );
}
