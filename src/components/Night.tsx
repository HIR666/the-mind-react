import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { MindCard, MindLabel } from './Mind';
import { ContentIcon } from './ContentIcon';
export function NeonEyebrow({ children }: { children: ReactNode; color?: string }) { return <MindLabel>{children}</MindLabel>; }
interface NightCardProps { icon: ReactNode; title: string; body: string; tone?: string; tag?: string }
export function NightCard({ icon, title, body, tag }: NightCardProps) {
  return <MindCard>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
      <Box aria-hidden sx={{ width: 48, height: 48, border: '1px solid', borderColor: 'divider', display: 'grid', placeItems: 'center', color: 'primary.main' }}><ContentIcon value={icon} /></Box>
      {tag && <Typography dir="ltr" sx={{ fontSize: '.7rem', letterSpacing: '.1em', color: 'text.secondary' }}>{tag}</Typography>}
    </Box><Typography variant="h5" component="h3" sx={{ mb: 1 }}>{title}</Typography><Typography sx={{ color: 'text.secondary', fontSize: '.95rem' }}>{body}</Typography>
  </MindCard>;
}
export function NightSectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return <Box sx={{ mb: { xs: 3, md: 4 } }}>{eyebrow && <MindLabel>{eyebrow}</MindLabel>}<Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.9rem' } }}>{title}</Typography>{subtitle && <Typography sx={{ mt: 1, color: 'text.secondary' }}>{subtitle}</Typography>}</Box>;
}
