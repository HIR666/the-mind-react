import { Card, CardContent, Typography } from '@mui/material';
import type { ReactNode } from 'react';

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

export function InfoCard({ icon, title, body, tone = 'mint' }: InfoCardProps) {
  return (
    <Card sx={{ height: '100%', bgcolor: tones[tone], border: 2, borderColor: 'primary.main', boxShadow: 4 }}>
      <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
        <Typography aria-hidden sx={{ fontSize: '2.15rem', mb: 1 }}>{icon}</Typography>
        <Typography variant="h5" sx={{ mb: 1 }}>{title}</Typography>
        <Typography color="text.secondary">{body}</Typography>
      </CardContent>
    </Card>
  );
}
