import { Box } from '@mui/material';
import { borders, radiusPx } from '../theme';

export interface PhotoItem { src: string; alt: string }

const tilts = ['-1.5deg', '2deg', '-2.5deg'];

export function PhotoGallery({ photos }: { photos: readonly PhotoItem[] }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.5fr 1fr 1fr' }, gridTemplateRows: { xs: '160px 140px', md: '220px 180px' }, gap: { xs: 2, md: 3 }, p: 1.5 }}>
      {photos.map((photo, index) => (
        <Box
          key={photo.src}
          component="img"
          src={photo.src}
          alt={photo.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: radiusPx.lg,
            border: borders.thick,
            boxShadow: 4,
            transform: `rotate(${tilts[index % tilts.length]})`,
            gridRow: index === 0 ? '1 / 3' : 'auto',
            gridColumn: index === 0 ? '1 / 2' : 'auto',
          }}
        />
      ))}
    </Box>
  );
}
