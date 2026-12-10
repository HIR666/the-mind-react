import { Box, Chip, Typography } from '@mui/material';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'right';
}

export function SectionHeader({ eyebrow, title, description, align = 'center' }: SectionHeaderProps) {
  return (
    <Box sx={{ textAlign: align, maxWidth: 760, mx: align === 'center' ? 'auto' : 0, mb: { xs: 4, md: 6 } }}>
      {eyebrow && <Chip label={eyebrow} color="secondary" sx={{ mb: 2, fontWeight: 800 }} />}
      <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.15rem' }, mb: description ? 2 : 0 }}>
        {title}
      </Typography>
      {description && <Typography color="text.secondary" sx={{ fontSize: { xs: '1rem', md: '1.15rem' } }}>{description}</Typography>}
    </Box>
  );
}
