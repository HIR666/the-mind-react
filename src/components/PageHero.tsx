import { Box, Chip, Container, Stack, Typography, useTheme } from '@mui/material';
import type { ReactNode } from 'react';
import { colors } from '../theme';
import { Doodle } from './Doodles';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  visual?: ReactNode;
  playful?: boolean;
}

export function PageHero({ eyebrow, title, description, actions, visual, playful = false }: PageHeroProps) {
  const dark = useTheme().palette.mode === 'dark';
  return (
    <Box sx={{ position: 'relative', pt: { xs: 5, md: 7 }, pb: { xs: 6, md: 8 }, overflow: 'hidden' }}>
      {!dark && <>
      <Doodle shape="star" color={playful ? colors.orange : colors.yellow} size={{ xs: 30, md: 46 }} rotate={-14} sx={{ top: { xs: 16, md: 36 }, insetInlineEnd: { xs: '6%', md: '4%' } }} />
      <Doodle shape="circle" color={playful ? colors.yellow : colors.pink} size={{ xs: 34, md: 52 }} rotate={8} sx={{ bottom: { xs: 24, md: 48 }, insetInlineStart: { xs: '4%', md: '3%' }, display: { xs: 'none', sm: 'block' } }} />
      </>}
      <Container maxWidth={visual ? "xl" : "lg"} sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: visual ? 'minmax(0, .95fr) minmax(0, 1.05fr)' : '1fr' }, gap: { xs: 5, md: 6 }, alignItems: 'center' }}>
          <Box>
            <Chip label={eyebrow} sx={dark ? { mb: 2, color: 'primary.main', borderColor: 'primary.dark' } : { bgcolor: playful ? 'accent.yellow' : 'accent.mint', mb: 2, transform: 'rotate(-2deg)' }} />
            <Typography variant="h1" sx={{ fontSize: { xs: '2.7rem', sm: '3.6rem', md: visual ? '4.85rem' : '4.15rem' }, maxWidth: 720 }}>{title}</Typography>
            <Typography sx={{ fontSize: { xs: '1.05rem', md: '1.25rem' }, color: 'text.secondary', maxWidth: 650, mt: 2 }}>{description}</Typography>
            {actions && <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3, alignItems: { xs: 'stretch', sm: 'center' } }}>{actions}</Stack>}
          </Box>
          {visual}
        </Box>
      </Container>
    </Box>
  );
}
