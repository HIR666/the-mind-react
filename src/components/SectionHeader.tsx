import { Box, Chip, Typography, useTheme } from '@mui/material';
import { colors } from '../theme';
import { Doodle } from './Doodles';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'right';
}

export function SectionHeader({ eyebrow, title, description, align = 'center' }: SectionHeaderProps) {
  const dark = useTheme().palette.mode === 'dark';
  return (
    <Box sx={{ textAlign: align, maxWidth: 760, mx: align === 'center' ? 'auto' : 0, mb: { xs: 4, md: 6 } }}>
      {eyebrow && (dark
        ? <Typography sx={{ color: 'primary.main', fontWeight: 800, mb: 1 }}>{eyebrow}</Typography>
        : <Chip label={eyebrow} sx={{ mb: 2, bgcolor: 'accent.yellow', color: 'primary.main', transform: 'rotate(-2deg)' }} />)}
      <Typography variant="h2" sx={{ fontSize: { xs: '2.1rem', md: '3.3rem' }, mb: description ? 1.5 : 0 }}>
        {title}
      </Typography>
      {!dark && <Box sx={{ position: 'relative', height: 18, width: 96, mx: align === 'center' ? 'auto' : 0, mb: description ? 1.5 : 0 }}>
        <Doodle shape="squiggle" color={colors.purple} size={96} animate={false} sx={{ inset: 0 }} />
      </Box>}
      {description && <Typography color="text.secondary" sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{description}</Typography>}
    </Box>
  );
}
