import { CloseRounded, RestaurantMenuRounded } from '@mui/icons-material';
import { Box, Button, CardActionArea, Chip, Dialog, DialogContent, DialogTitle, IconButton, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import type { MenuCategory, MenuItem } from '../../types/menu';
import { availabilityLabel, menuPrice } from '../../services/menuData';
import { MindCard } from '../Mind';

export function MenuImage({ item, large = false }: { item: MenuItem; large?: boolean }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = item.image_url && item.image_url !== failedUrl;
  return <Box sx={{ aspectRatio: '4 / 3', width: '100%', bgcolor: 'accent.yellowSoft', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
    {showImage ? <Box component="img" src={item.image_url!} alt={item.name} width={item.image_width ?? undefined} height={item.image_height ?? undefined} loading={large ? 'eager' : 'lazy'} decoding="async" onError={() => setFailedUrl(item.image_url)} sx={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} /> :
      <Stack alignItems="center" gap={1} sx={{ p: 3, color: 'text.secondary' }}><RestaurantMenuRounded aria-hidden sx={{ fontSize: 40 }} /><Typography variant="caption">الصورة غير متوفرة</Typography></Stack>}
  </Box>;
}
export function ServiceHours({ category }: { category: MenuCategory }) {
  if (!category.service_hours) return null;
  const hours = category.service_hours;
  return <Typography variant="body2" color="text.secondary">أوقات التقديم: <bdi>{hours.from.slice(0, 5)}–{hours.to.slice(0, 5)}</bdi> · {hours.timezone === 'Asia/Baghdad' ? 'بتوقيت بغداد' : <bdi>{hours.timezone}</bdi>}{!category.available_now && ' · خارج أوقات التقديم حالياً'}</Typography>;
}
export function MenuItemCard({ item, onSelect }: { item: MenuItem; onSelect: (item: MenuItem) => void }) {
  return <MindCard component="article" sx={{ padding: '0 !important', overflow: 'hidden' }}>
    <CardActionArea onClick={() => onSelect(item)} aria-label={`تفاصيل ${item.name} — ${menuPrice(item)}`} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: -4 } }}>
      <MenuImage item={item} />
      <Box sx={{ p: { xs: 2, md: 2.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Stack direction="row" alignItems="baseline" justifyContent="space-between" gap={2}><Typography component="h3" variant="h5" sx={{ fontSize: '1.5rem', minWidth: 0, flex: 1 }}>{item.name}</Typography><Typography sx={{ fontSize: '1rem', fontWeight: 800, color: 'primary.main', flexShrink: 0 }}><bdi>{menuPrice(item)}</bdi></Typography></Stack>
        {item.name_en && <Typography component="p" dir="ltr" sx={{ textAlign: 'start', fontSize: '.8rem', color: 'text.secondary', mt: .5 }}>{item.name_en}</Typography>}
        {item.description && <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.description}</Typography>}
        <Stack direction="row" alignItems="center" justifyContent="space-between" gap={1} sx={{ mt: 'auto', pt: 2 }}>
          {!item.available_now ? <Chip size="small" label={availabilityLabel(item)} sx={{ color: 'error.main', fontSize: '.7rem', maxWidth: '100%', '& .MuiChip-label': { whiteSpace: 'normal' } }} /> : <Typography variant="caption" color="text.secondary">عرض التفاصيل ←</Typography>}
          <Typography variant="caption" color="text.secondary"><bdi>{item.code}</bdi></Typography>
        </Stack>
      </Box>
    </CardActionArea>
  </MindCard>;
}
export function MenuItemDialog({ item, category, onClose }: { item: MenuItem | null; category?: MenuCategory; onClose: () => void }) {
  return <Dialog open={!!item} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="menu-item-title" PaperProps={{ sx: { border: '2px solid', borderColor: 'var(--mind-borderStrong)', boxShadow: 'var(--mind-shadow)', maxWidth: 620, m: { xs: 1.5, sm: 4 }, width: { xs: 'calc(100% - 24px)', sm: '100%' } } }}>
    {item && <>
      <DialogTitle id="menu-item-title" sx={{ paddingInlineStart: 3, paddingInlineEnd: 8 }}><Typography component="span" variant="h4">{item.name}</Typography><IconButton autoFocus onClick={onClose} aria-label="اغلق تفاصيل الصنف" sx={{ position: 'absolute', insetInlineEnd: 12, top: 12 }}><CloseRounded /></IconButton></DialogTitle>
      <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
        <MenuImage key={item.id} item={item} large />
        <Stack direction="row" justifyContent="space-between" gap={2} alignItems="baseline" sx={{ mt: 3 }}><Typography dir="ltr" color="text.secondary">{item.name_en}</Typography><Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'primary.main' }}><bdi>{menuPrice(item)}</bdi></Typography></Stack>
        <Typography sx={{ my: 2 }}>{item.description}</Typography>
        <Typography component="h3" variant="h6">المكوّنات</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>{item.ingredients_text || item.ingredients.join('، ') || 'لم تُذكر المكوّنات لهذا الصنف.'}</Typography>
        <Chip label={availabilityLabel(item)} sx={{ color: item.available_now ? 'primary.main' : 'error.main', mb: 1 }} />
        {category && <ServiceHours category={category} />}
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>رمز الصنف: <bdi>{item.code}</bdi></Typography>
        <Button onClick={onClose} variant="outlined" fullWidth sx={{ mt: 3 }}>رجوع للمنيو</Button>
      </DialogContent>
    </>}
  </Dialog>;
}
