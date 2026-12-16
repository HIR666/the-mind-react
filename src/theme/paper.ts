/** Pencil shading stays at the edge of the sheet, away from reading areas.
 * Inset decoration works on clipped cards and never intercepts a control.
 */
export const sketchPaperSx = {
  position: 'relative',
  backgroundImage: 'var(--mind-texture)',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: '3px',
    zIndex: 1,
    pointerEvents: 'none',
    border: '0.7px solid color-mix(in srgb, var(--mind-borderStrong) 35%, transparent)',
    borderRadius: '3px 5px 2px 4px / 5px 2px 4px 3px',
    backgroundImage: [
      'repeating-linear-gradient(133deg, transparent 0 2px, color-mix(in srgb, var(--mind-borderStrong) 42%, transparent) 2px 2.7px, transparent 2.7px 4.5px)',
      'repeating-linear-gradient(137deg, transparent 0 3px, color-mix(in srgb, var(--mind-borderStrong) 34%, transparent) 3px 3.6px, transparent 3.6px 6px)',
    ].join(','),
    backgroundSize: '100% 6px, 5px 100%',
    backgroundPosition: 'left bottom, left top',
    backgroundRepeat: 'no-repeat',
  },
  '@media print': { '&::after': { display: 'none' } },
} as const;
