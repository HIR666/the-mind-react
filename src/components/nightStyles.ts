import { night } from '../theme';

/** Dark panel look for forms and lists on the school pages. */
export const nightPanelSx = {
  bgcolor: night.surface,
  border: `1px solid ${night.line}`,
  borderRadius: '24px',
  p: { xs: 2.5, sm: 4, md: 5 },
} as const;
