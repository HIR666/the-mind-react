import { Box, type SxProps, type Theme } from '@mui/material';
import { keyframes } from '@emotion/react';
import { colors } from '../theme';

const bob = keyframes`0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-8px) rotate(var(--r,0deg))}`;

type Shape = 'star' | 'circle' | 'squiggle' | 'pin';

function ShapeSvg({ shape, fill }: { shape: Shape; fill: string }) {
  const stroke = colors.ink;
  switch (shape) {
    case 'star':
      return <svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 3l5.6 13.2L44 18l-11 9.6L36.4 42 24 34.6 11.6 42 15 27.6 4 18l14.4-1.8z" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" /></svg>;
    case 'circle':
      return <svg viewBox="0 0 48 48" width="100%" height="100%"><circle cx="24" cy="24" r="20" fill={fill} stroke={stroke} strokeWidth="3" /><circle cx="18" cy="18" r="3" fill={stroke} /><circle cx="28" cy="15" r="3" fill={stroke} /><circle cx="25" cy="25" r="3" fill={stroke} /></svg>;
    case 'squiggle':
      return <svg viewBox="0 0 80 24" width="100%" height="100%"><path d="M4 14c8-10 14-10 20 0s12 10 18 0 12-10 18 0 10 8 16 2" fill="none" stroke={fill} strokeWidth="6" strokeLinecap="round" /></svg>;
    case 'pin':
      return <svg viewBox="0 0 32 64" width="100%" height="100%"><path d="M16 3c6 0 7 7 5 12-2 4-2 6 1 10 5 8 6 20 2 32-1 3-3 4-8 4s-7-1-8-4c-4-12-3-24 2-32 3-4 3-6 1-10-2-5-1-12 5-12z" fill={colors.surface} stroke={stroke} strokeWidth="3" strokeLinejoin="round" /><path d="M8.5 22h15M8 27h16" stroke={fill} strokeWidth="3.5" /></svg>;
  }
}

interface DoodleProps {
  shape: Shape;
  color: string;
  size: number | Record<string, number>;
  rotate?: number;
  animate?: boolean;
  sx?: SxProps<Theme>;
}

/** Small flyer-style decoration: absolutely positioned, hidden from screen readers. */
export function Doodle({ shape, color, size, rotate = 0, animate = true, sx }: DoodleProps) {
  return (
    <Box
      aria-hidden
      sx={[
        {
          position: 'absolute',
          width: size,
          aspectRatio: shape === 'squiggle' ? '80 / 24' : shape === 'pin' ? '1 / 2' : '1 / 1',
          '& svg': { display: 'block' },
          pointerEvents: 'none',
          zIndex: 0,
          '--r': `${rotate}deg`,
          transform: `rotate(${rotate}deg)`,
          animation: animate ? `${bob} 5s ease-in-out infinite` : 'none',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <ShapeSvg shape={shape} fill={color} />
    </Box>
  );
}
