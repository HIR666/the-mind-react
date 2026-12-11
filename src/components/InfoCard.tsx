import { Box, Card, CardContent, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { borders, shadows } from '../theme';

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  body: string;
  tone?: 'mint' | 'purple' | 'yellow' | 'peach' | 'sky' | 'pink';
}

const tones = {
  mint: 'accent.mint',
  purple: 'accent.purpleSoft',
  yellow: 'accent.yellowSoft',
  peach: 'accent.peach',
  sky: 'accent.skySoft',
  pink: 'accent.pinkSoft',
} as const;

// A slight, alternating tilt per tone keeps a row of cards feeling hand-placed.
const tilts = { mint: -1, purple: .8, yellow: -.6, peach: 1, sky: -.8, pink: .6 } as const;

export function InfoCard({ icon, title, body, tone = 'mint' }: InfoCardProps) {
  return (
    <Card sx={{ height: '100%', bgcolor: tones[tone], border: borders.thick, boxShadow: 4, transform: { md: `rotate(${tilts[tone]}deg)` } }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
        <Box aria-hidden sx={{ width: 60, height: 60, borderRadius: '50%', bgcolor: 'background.paper', border: borders.thin, boxShadow: shadows.popSmall, display: 'grid', placeItems: 'center', fontSize: '1.9rem', mb: 2 }}>{icon}</Box>
        <Typography variant="h5" sx={{ mb: 1 }}>{title}</Typography>
        <Typography color="text.secondary">{body}</Typography>
      </CardContent>
    </Card>
  );
}
