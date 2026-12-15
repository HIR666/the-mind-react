import { CloseRounded, SearchRounded } from '@mui/icons-material';
import { Alert, Box, Button, Chip, Container, IconButton, InputAdornment, Skeleton, Stack, TextField, Typography } from '@mui/material';
import { useRef, useState } from 'react';
import { MindCard, MindLabel, MindSection } from '../components/Mind';
import { MenuItemCard, MenuItemDialog, ServiceHours } from '../components/menu/MenuItemCard';
import { useMenu } from '../hooks/useMenu';
import { searchMenu } from '../services/menuData';
import type { MenuItem } from '../types/menu';

const gridSx = { display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 2.5, md: 3 } } as const;
function MenuSkeleton() {
  return <Box role="status" aria-label="جاري تحميل المنيو" aria-busy="true"><Typography color="text.secondary" sx={{ mb: 3 }}>نحضّر لكم المنيو…</Typography><Box sx={gridSx}>{Array.from({ length: 6 }, (_, index) => <MindCard key={index} aria-hidden="true"><Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto' }} /><Skeleton width="75%" height={48} /><Skeleton width="45%" /><Skeleton width="90%" /></MindCard>)}</Box></Box>;
}
export function MenuPage() {
  const { data, loading, failed, retry } = useMenu();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const catalogue = useRef<HTMLDivElement>(null);
  const categories = data?.data ?? [];
  const matches = searchMenu(categories, query);
  const featured = matches.flatMap(category => category.items).filter(item => item.is_featured);
  const visible = matches.filter(category => selectedCategory === 'all' || selectedCategory === category.slug);
  const count = selectedCategory === 'featured' ? featured.length : visible.reduce((sum, category) => sum + category.items.length, 0);
  const chosenCategory = categories.find(category => category.items.some(item => item.id === selectedId));
  const chosen = chosenCategory?.items.find(item => item.id === selectedId) ?? null;
  const select = (slug: string) => {
    setSelectedCategory(slug);
    requestAnimationFrame(() => catalogue.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
  };
  const reset = () => { setQuery(''); setSelectedCategory('all'); };
  const openItem = (item: MenuItem) => setSelectedId(item.id);
  return <>
    <MindSection sx={{ pt: { xs: 5, md: 7 }, pb: { xs: 4, md: 5 } }}>
      <MindLabel>THE MIND / CAFÉ MENU</MindLabel>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' }, gap: { xs: 3, md: 6 }, alignItems: 'end' }}>
        <Box><Typography variant="h1" sx={{ fontSize: { xs: '3.8rem', md: '5.5rem' } }}>على ذوقكم<span style={{ color: 'var(--mind-secondary)' }}>.</span></Typography><Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 520, fontSize: '1.1rem' }}>قهوة على مهلكم، ولقمة تكمّل القعدة. تصفّحوا المنيو واختاروا اللي يعجبكم.</Typography></Box>
        <TextField label="ابحث في المنيو" placeholder="اسم، مكوّن، أو رمز الصنف" value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" type="search" InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment>, endAdornment: query ? <InputAdornment position="end"><IconButton aria-label="مسح البحث" onClick={() => setQuery('')}><CloseRounded /></IconButton></InputAdornment> : undefined }} />
      </Box>
      {data && <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}><bdi>{data.meta.category_count}</bdi> قسم · <bdi>{data.meta.item_count}</bdi> صنف · الأسعار بـ <bdi>{data.meta.currency === 'IQD' ? 'الدينار العراقي' : data.meta.currency}</bdi></Typography>}
    </MindSection>

    {data && categories.length > 0 && <Box component="nav" aria-label="أقسام المنيو" sx={{ position: 'sticky', top: 'var(--mind-header-height)', zIndex: 1090, bgcolor: 'background.default', borderBlock: '1px solid', borderColor: 'divider' }}>
      <Container><Stack direction="row" gap={1} sx={{ overflowX: 'auto', py: 1.5, minHeight: 68, scrollbarWidth: 'thin', '& > *': { flexShrink: 0 }, '&:focus-within': { outlineOffset: -3 } }}>
        <Chip clickable label="كل المنيو" color={selectedCategory === 'all' ? 'primary' : 'default'} aria-pressed={selectedCategory === 'all'} onClick={() => select('all')} />
        {categories.some(category => category.items.some(item => item.is_featured)) && <Chip clickable label="الأكثر طلباً" color={selectedCategory === 'featured' ? 'primary' : 'default'} aria-pressed={selectedCategory === 'featured'} onClick={() => select('featured')} />}
        {categories.map(category => <Chip key={category.id} clickable label={category.display_name} color={selectedCategory === category.slug ? 'primary' : 'default'} aria-pressed={selectedCategory === category.slug} onClick={() => select(category.slug)} />)}
      </Stack></Container>
    </Box>}

    <MindSection sx={{ pt: { xs: 4, md: 5 } }}>
      <Box ref={catalogue} id="menu-catalogue" sx={{ scrollMarginTop: 'calc(var(--mind-header-height) + 90px)' }}>
        {loading && !data && <MenuSkeleton />}
        {loading && data && <Typography role="status" color="text.secondary" sx={{ mb: 3 }}>جاري تحديث المنيو والتوفّر…</Typography>}
        {failed && <MindCard role="alert" sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>المنيو ما وصلنا بعد</Typography><Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>تعذّر تحميل المنيو. تأكدوا من الاتصال وحاولوا مرة ثانية.</Typography><Button variant="contained" onClick={() => { setSelectedId(null); retry(); }} sx={{ alignSelf: 'center' }}>إعادة المحاولة</Button></MindCard>}
        {data && categories.length === 0 && <MindCard sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>المنيو قيد التحضير</Typography><Typography color="text.secondary" sx={{ mt: 2 }}>الأقسام والأصناف راح تظهر هنا بعد إضافتها.</Typography></MindCard>}
        {data && categories.length > 0 && <>
          <Typography role="status" aria-live="polite" variant="body2" color="text.secondary" sx={{ mb: 3 }}>{count} صنف{query.trim() && <> يطابق «{query}»</>}</Typography>
          {count === 0 && <MindCard sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>{query.trim() ? 'ما لقينا صنف بهذا البحث' : 'ماكو أصناف بهذا القسم حالياً'}</Typography><Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>جرّبوا اسماً أو مكوّناً آخر، أو رجعوا لكل المنيو.</Typography><Button variant="outlined" onClick={reset} sx={{ alignSelf: 'center' }}>مسح البحث وعرض الكل</Button></MindCard>}
          {(selectedCategory === 'all' || selectedCategory === 'featured') && featured.length > 0 && <Box component="section" aria-labelledby="menu-featured-title" sx={{ mb: 6 }}><MindLabel>THE MIND / FAVOURITES</MindLabel><Typography id="menu-featured-title" variant="h2" sx={{ fontSize: { xs: '2.3rem', md: '3rem' }, mb: 3 }}>الأكثر طلباً</Typography><Box sx={gridSx}>{featured.map(item => <MenuItemCard key={item.id} item={item} onSelect={openItem} />)}</Box></Box>}
          {selectedCategory !== 'featured' && visible.map((category, index) => (category.items.length > 0 || !query.trim()) && <Box component="section" key={category.id} id={`menu-category-${category.slug}`} aria-labelledby={`menu-heading-${category.id}`} sx={{ mb: 6 }}>
            <Box sx={{ borderTop: '2px solid', borderColor: 'text.primary', pt: 3, mb: 3 }}><MindLabel>THE MIND / {String(index + 1).padStart(2, '0')}</MindLabel><Typography id={`menu-heading-${category.id}`} variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.2rem' } }}>{category.display_name}</Typography>{category.name_en && <Typography dir="ltr" sx={{ textAlign: 'start', fontSize: '.8rem', color: 'text.secondary', mb: 1 }}>{category.name_en}</Typography>}<ServiceHours category={category} />{!category.available_now && !category.service_hours && <Alert severity="info" sx={{ mt: 2 }}>هذا القسم غير متاح حالياً؛ يمكنكم تصفّح أصنافه.</Alert>}</Box>
            <Box sx={gridSx}>{category.items.map(item => <MenuItemCard key={item.id} item={item} onSelect={openItem} />)}</Box>
            {category.items.length === 0 && <Typography color="text.secondary">ماكو أصناف بهذا القسم حالياً.</Typography>}
          </Box>)}
        </>}
      </Box>
    </MindSection>
    <MenuItemDialog item={chosen} category={chosenCategory} onClose={() => setSelectedId(null)} />
  </>;
}
