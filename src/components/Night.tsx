import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { night } from '../theme';

/** Small neon label above a heading, e.g. "الفكرة". */
export function NeonEyebrow({ children }: { children: ReactNode }) {
  return <Typography sx={{ color: night.neon, fontWeight: 800, fontSize: '.95rem', mb: 1 }}>{children}</Typography>;
}

/** Dark card with a neon-tinted icon tile, used across the school pages. */
export function NightCard({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <Box sx={{ height: '100%', bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: '20px', p: { xs: 2.5, md: 3 }, transition: 'border-color .2s ease, transform .2s ease', '&:hover': { borderColor: night.neonDeep, transform: 'translateY(-3px)' } }}>
      <Box aria-hidden sx={{ width: 52, height: 52, borderRadius: '14px', bgcolor: night.neonTint, border: `1px solid ${night.neonDeep}`, display: 'grid', placeItems: 'center', fontSize: '1.6rem', mb: 2 }}>{icon}</Box>
      <Typography variant="h6" sx={{ mb: .5 }}>{title}</Typography>
      <Typography sx={{ color: 'text.secondary', fontSize: '.95rem' }}>{body}</Typography>
    </Box>
  );
}

/** Heading block for night-style sections: optional neon eyebrow, title, muted subtitle. */
export function NightSectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <Box sx={{ mb: { xs: 3, md: 4 } }}>
      {eyebrow && <NeonEyebrow>{eyebrow}</NeonEyebrow>}
      <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.8rem' } }}>{title}</Typography>
      {subtitle && <Typography sx={{ fontWeight: 700, mt: 1, color: 'text.secondary' }}>{subtitle}</Typography>}
    </Box>
  );
}
