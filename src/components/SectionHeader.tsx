import { Box, Typography } from '@mui/material';
import { MindLabel } from './Mind';
interface SectionHeaderProps { eyebrow?: string; title: string; description?: string; align?: 'center' | 'right' }
export function SectionHeader({ eyebrow, title, description, align = 'center' }: SectionHeaderProps) {
  return <Box sx={{ textAlign: align, maxWidth: 760, mx: align === 'center' ? 'auto' : 0, mb: { xs: 3, md: 4 } }}>{eyebrow && <MindLabel>{eyebrow}</MindLabel>}<Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>{title}</Typography>{description && <Typography color="text.secondary" sx={{ mt: 1.5 }}>{description}</Typography>}</Box>;
}
