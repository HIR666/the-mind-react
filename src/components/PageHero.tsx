import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  visual?: ReactNode;
  playful?: boolean;
}

export function PageHero({ eyebrow, title, description, actions, visual, playful = false }: PageHeroProps) {
  return (
    <Box sx={{ bgcolor: playful ? 'accent.purpleSoft' : 'background.default', pt: { xs: 6, md: 9 }, pb: { xs: 8, md: 12 }, overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: visual ? 'minmax(0, .9fr) minmax(0, 1.1fr)' : '1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
          <Box>
            <Chip label={eyebrow} sx={{ bgcolor: playful ? 'accent.yellow' : 'accent.mint', fontWeight: 800, mb: 2 }} />
            <Typography variant="h1" sx={{ fontSize: { xs: '2.75rem', sm: '3.5rem', md: '5rem' }, maxWidth: 720 }}>{title}</Typography>
            <Typography sx={{ fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'text.secondary', maxWidth: 650, mt: 2 }}>{description}</Typography>
            {actions && <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4, alignItems: { xs: 'stretch', sm: 'center' } }}>{actions}</Stack>}
          </Box>
          {visual}
        </Box>
      </Container>
    </Box>
  );
}
