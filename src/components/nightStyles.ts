import { sketchPaperSx } from '../theme/paper';
import { paper } from '../theme/tokens';
/** Shared printed-stock panel for forms, lists and permission sheets. */
export const nightPanelSx = {
  ...sketchPaperSx,
  bgcolor: 'background.paper', border: paper.outline,
  borderRadius: paper.corners, backgroundImage: 'var(--mind-texture)', boxShadow: 'var(--mind-shadow)', p: { xs: 2.5, md: 4 },
} as const;
