import { Box } from '@mui/material';

export interface PhotoItem { src: string; alt: string }

export function PhotoGallery({ photos }: { photos: readonly PhotoItem[] }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.5fr 1fr 1fr' }, gridTemplateRows: { xs: '160px 140px', md: '220px 180px' }, gap: 1.5 }}>
      {photos.map((photo, index) => (
        <Box
          key={photo.src}
          component="img"
          src={photo.src}
          alt={photo.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 3, border: 2, borderColor: 'primary.main', gridRow: index === 0 ? '1 / 3' : 'auto', gridColumn: index === 0 ? '1 / 2' : 'auto' }}
        />
      ))}
    </Box>
  );
}
