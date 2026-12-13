import { Box } from '@mui/material';
import { keyframes } from '@emotion/react';
import { colors, fonts, radiusPx } from '../theme';

const float = keyframes`0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(2deg)}`;

interface HeroPhotoProps {
  src: string;
  alt: string;
  /** Pill sticker on the lower corner. */
  sticker?: string;
  stickerColor?: string;
  /** Round badge on the upper corner; use \n for a line break. */
  badge?: string;
  /** Colour of the tilted block behind the photo. */
  backer?: string;
}

/** One big tilted photo with a coloured backer and stickers: the home-page hero look. */
export function HeroPhoto({ src, alt, sticker, stickerColor = colors.pink, badge, backer = colors.green }: HeroPhotoProps) {
  return (
    <Box sx={{ position: 'relative', mx: { xs: 1.5, md: 4 }, animation: `${float} 7s ease-in-out infinite`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, bgcolor: backer, border: 3, borderColor: 'primary.main', borderRadius: radiusPx.lg, transform: 'rotate(4deg) translate(-14px, 10px)' }} />
      <Box component="img" src={src} alt={alt} sx={{ position: 'relative', width: '100%', display: 'block', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: radiusPx.lg, border: 3, borderColor: 'primary.main', boxShadow: 8, transform: 'rotate(-2deg)' }} />
      {sticker && (
        <Box sx={{ position: 'absolute', insetInlineStart: { xs: -10, md: -34 }, bottom: { xs: -22, md: 34 }, bgcolor: stickerColor, color: 'primary.main', border: 3, borderColor: 'primary.main', borderRadius: radiusPx.pill, px: 2.5, py: 1, boxShadow: 4, fontFamily: fonts.display, fontWeight: 800, fontSize: { xs: '1.05rem', md: '1.35rem' }, transform: 'rotate(6deg)' }}>{sticker}</Box>
      )}
      {badge && (
        <Box sx={{ position: 'absolute', insetInlineEnd: { xs: -8, md: -22 }, top: { xs: -18, md: -26 }, bgcolor: 'accent.yellow', color: 'primary.main', border: 3, borderColor: 'primary.main', borderRadius: '50%', width: { xs: 78, md: 104 }, height: { xs: 78, md: 104 }, display: 'grid', placeItems: 'center', textAlign: 'center', boxShadow: 4, fontFamily: fonts.display, fontWeight: 800, lineHeight: 1.1, fontSize: { xs: '.85rem', md: '1.05rem' }, whiteSpace: 'pre-line', transform: 'rotate(-10deg)' }}>{badge}</Box>
      )}
    </Box>
  );
}
