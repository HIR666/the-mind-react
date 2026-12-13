import { Box, Stack, Typography, useTheme } from '@mui/material';
import { radiusPx } from '../theme';

export interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  const dark = useTheme().palette.mode === 'dark';
  return (
    <Stack component="ol" spacing={0} sx={{ p: 0, m: 0, listStyle: 'none' }}>
      {items.map((item, index) => (
        <Box component="li" key={item.time} sx={{ display: 'grid', gridTemplateColumns: { xs: '76px 1fr', md: '110px 1fr' }, gap: 2 }}>
          <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {index < items.length - 1 && <Box sx={{ position: 'absolute', top: 34, bottom: 0, width: dark ? 2 : 3, bgcolor: dark ? 'divider' : 'accent.purple' }} />}
            <Box sx={{ zIndex: 1, ...(dark ? { bgcolor: 'background.paper', color: 'primary.main', border: 1, borderColor: 'primary.dark' } : { bgcolor: 'accent.yellow', border: 2, borderColor: 'primary.main' }), borderRadius: radiusPx.pill, px: 1.25, height: 34, display: 'flex', alignItems: 'center', fontWeight: 800 }}>
              {item.time}
            </Box>
          </Box>
          <Box sx={{ pb: 3 }}>
            <Typography variant="h5" sx={{ mb: .5 }}>{item.title}</Typography>
            <Typography color="text.secondary">{item.description}</Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  );
}
