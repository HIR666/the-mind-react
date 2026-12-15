import { Box, Container, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { MindLabel } from './Mind';
interface PageHeroProps { eyebrow: string; title: string; description: string; actions?: ReactNode; visual?: ReactNode; playful?: boolean }
export function PageHero({ eyebrow, title, description, actions, visual }: PageHeroProps) {
  return <Box sx={{ pt: { xs: 5, md: 8 }, pb: { xs: 5, md: 7 }, borderBottom: '1px solid', borderColor: 'divider' }}><Container><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: visual ? '1fr 1fr' : '1fr' }, gap: 5, alignItems: 'center' }}><Box><MindLabel>{eyebrow}</MindLabel><Typography variant="h1" sx={{ fontSize: { xs: '2.9rem', md: '4.5rem' }, maxWidth: 760 }}>{title}</Typography><Typography color="text.secondary" sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, maxWidth: 650, mt: 2 }}>{description}</Typography>{actions && <Stack direction={{ xs: 'column', sm: 'row' }} gap={1.5} sx={{ mt: 3 }}>{actions}</Stack>}</Box>{visual}</Box></Container></Box>;
}
