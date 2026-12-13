import { night, radiusPx } from '../theme';

/** Dark panel look for forms and lists on the school pages. */
export const nightPanelSx = {
  bgcolor: night.surface,
  border: `1px solid ${night.line}`,
  borderRadius: radiusPx.lg,
  p: { xs: 2.5, md: 4 },
} as const;
