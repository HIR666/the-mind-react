import { CloseRounded, SearchRounded } from '@mui/icons-material';
import { Alert, Box, Button, IconButton, InputAdornment, Skeleton, TextField, Typography } from '@mui/material';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MindCard, MindLabel, MindSection } from '../components/Mind';
import { MenuCategoryNavigation } from '../components/menu/MenuCategoryNavigation';
import { MenuItemCard, MenuItemDialog, ServiceHours } from '../components/menu/MenuItemCard';
import { buildMenuGroups, selectedGroupCategory, type MenuGroupId } from '../content/menuGroups';
import { useMenu } from '../hooks/useMenu';
import { searchMenu } from '../services/menuData';
import type { MenuItem } from '../types/menu';

const gridSx = {
  display: 'grid',
  gridTemplateColumns: {
    xs: 'repeat(2, minmax(0, 1fr))',
    sm: 'repeat(3, minmax(0, 1fr))',
    lg: 'repeat(4, minmax(0, 1fr))',
  },
  gap: { xs: 1.5, sm: 2, md: 3 },
} as const;
function MenuSkeleton() {
  return <Box role="status" aria-label="جاري تحميل المنيو" aria-busy="true"><Typography color="text.secondary" sx={{ mb: 3 }}>نحضّر لكم المنيو…</Typography><Box sx={gridSx}>{Array.from({ length: 8 }, (_, index) => <MindCard key={index} aria-hidden="true"><Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto' }} /><Skeleton width="75%" height={48} /><Skeleton width="45%" /><Skeleton width="90%" /></MindCard>)}</Box></Box>;
}
export function MenuPage() {
  const { data, loading, failed, retry } = useMenu();
  const [query, setQuery] = useState('');
  const [activeGroupId, setActiveGroupId] = useState<MenuGroupId>('');
  const [activeCategoryByGroup, setActiveCategoryByGroup] = useState<Partial<Record<MenuGroupId, number>>>({});
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const catalogue = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef(0);
  const categories = data?.data ?? [];
  const hasMenu = categories.length > 0;
  const menuGroups = buildMenuGroups(data);
  const activeGroup = menuGroups.find(group => group.id === activeGroupId) ?? menuGroups.find(group => group.categoryIds.length > 0) ?? menuGroups[0];
  const currentGroupId = activeGroup?.id ?? '';
  const activeCategory = selectedGroupCategory(categories, currentGroupId, activeCategoryByGroup[currentGroupId], menuGroups);
  const hasChildSelector = (activeGroup?.categoryIds.length ?? 0) > 1 && !!activeCategory;
  const visibleCategory = activeCategory ? searchMenu([activeCategory], query)[0] : undefined;
  const count = visibleCategory?.items.length ?? 0;
  const chosenCategory = categories.find(category => category.items.some(item => item.id === selectedId));
  const chosen = chosenCategory?.items.find(item => item.id === selectedId) ?? null;

  const measureNavigation = useCallback(() => {
    page.current?.style.setProperty('--mind-menu-nav-height', `${navigation.current?.getBoundingClientRect().height ?? 0}px`);
    const rootPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    page.current?.style.setProperty('--mind-menu-root-scroll-padding', `${rootPadding}px`);
  }, []);
  useLayoutEffect(() => {
    const element = navigation.current;
    if (!element) return;
    measureNavigation();
    const observer = new ResizeObserver(measureNavigation);
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasMenu, measureNavigation]);
  useEffect(() => () => cancelAnimationFrame(scrollFrame.current), []);

  const scrollToCatalogue = () => {
    cancelAnimationFrame(scrollFrame.current);
    scrollFrame.current = requestAnimationFrame(() => {
      // Measure after the new child selector mounts/unmounts, before reading scroll-margin.
      measureNavigation();
      catalogue.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
  };
  const selectGroup = (groupId: MenuGroupId) => {
    setActiveGroupId(groupId);
    setQuery('');
    setSelectedId(null);
    scrollToCatalogue();
  };
  const selectCategory = (categoryId: number) => {
    setActiveCategoryByGroup(previous => ({ ...previous, [currentGroupId]: categoryId }));
    setQuery('');
    setSelectedId(null);
    scrollToCatalogue();
  };
  const openItem = (item: MenuItem) => setSelectedId(item.id);
  return <Box ref={page} sx={{ '--mind-menu-nav-height': '0px' }}>
    <MindSection sx={{ pt: { xs: 5, md: 7 }, pb: { xs: 4, md: 5 } }}>
      <MindLabel>THE MIND / CAFÉ MENU</MindLabel>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' }, gap: { xs: 3, md: 6 }, alignItems: 'end' }}>
        <Box><Typography variant="h1" sx={{ fontSize: { xs: '3.8rem', md: '5.5rem' } }}>على ذوقكم<span style={{ color: 'var(--mind-secondary)' }}>.</span></Typography><Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 520, fontSize: '1.1rem' }}>قهوة على مهلكم، ولقمة تكمّل القعدة. تصفّحوا المنيو واختاروا اللي يعجبكم.</Typography></Box>
        <TextField label="ابحث في هذا القسم" placeholder="اسم، مكوّن، أو رمز الصنف" helperText={activeCategory ? `البحث في ${activeCategory.display_name}` : undefined} value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" type="search" InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment>, endAdornment: query ? <InputAdornment position="end"><IconButton aria-label="مسح البحث" onClick={() => setQuery('')}><CloseRounded /></IconButton></InputAdornment> : undefined }} />
      </Box>
      {data && <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}><bdi>{data.meta.category_count}</bdi> قسم · <bdi>{data.meta.item_count}</bdi> صنف · الأسعار بـ <bdi>{data.meta.currency === 'IQD' ? 'الدينار العراقي' : data.meta.currency}</bdi></Typography>}
    </MindSection>

    {data && hasMenu && <MenuCategoryNavigation navigationRef={navigation} categories={categories} groups={menuGroups} activeGroupId={currentGroupId}
      activeCategoryId={activeCategory?.id} onGroupChange={selectGroup} onCategoryChange={selectCategory} />}

    <MindSection sx={{ pt: { xs: 4, md: 5 } }}>
      <Box ref={catalogue} id="menu-category-panel" role={hasChildSelector ? 'tabpanel' : 'region'} tabIndex={hasMenu ? 0 : undefined}
        aria-labelledby={hasMenu ? hasChildSelector ? `menu-category-tab-${activeCategory?.id}` : `menu-group-${currentGroupId}` : undefined}
        aria-label={!hasMenu ? 'المنيو' : undefined}
        sx={{ scrollMarginTop: 'calc(var(--mind-header-height) + var(--mind-menu-nav-height) + 20px - var(--mind-menu-root-scroll-padding, 0px))', minHeight: hasMenu ? 'calc(100svh - var(--mind-header-height) - var(--mind-menu-nav-height) - 40px)' : undefined }}>
        {loading && !data && <MenuSkeleton />}
        {loading && data && <Typography role="status" color="text.secondary" sx={{ mb: 3 }}>جاري تحديث المنيو والتوفّر…</Typography>}
        {failed && <MindCard role="alert" sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>المنيو ما وصلنا بعد</Typography><Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>تعذّر تحميل المنيو. تأكدوا من الاتصال وحاولوا مرة ثانية.</Typography><Button variant="contained" onClick={() => { setSelectedId(null); retry(); }} sx={{ alignSelf: 'center' }}>إعادة المحاولة</Button></MindCard>}
        {data && categories.length === 0 && <MindCard sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>المنيو قيد التحضير</Typography><Typography color="text.secondary" sx={{ mt: 2 }}>الأقسام والأصناف راح تظهر هنا بعد إضافتها.</Typography></MindCard>}
        {data && categories.length > 0 && <>
          <Typography role="status" aria-live="polite" variant="body2" color="text.secondary" sx={{ mb: 3 }}>{count} صنف{activeCategory && <> في {activeCategory.display_name}</>}{query.trim() && <> يطابق «{query}»</>}</Typography>
          {!activeCategory && <MindCard sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>أقسام هذه المجموعة غير متوفرة حالياً</Typography><Typography color="text.secondary" sx={{ mt: 2 }}>اختاروا مجموعة ثانية من المنيو.</Typography></MindCard>}
          {activeCategory && visibleCategory && <Box component="section" id={`menu-category-${activeCategory.slug}`} aria-labelledby={`menu-heading-${activeCategory.id}`} sx={{ mb: 6 }}>
            <Box sx={{ borderTop: '2px solid', borderColor: 'var(--mind-borderStrong)', pt: 3, mb: 3 }}><MindLabel>THE MIND / {activeGroup?.label}</MindLabel><Typography id={`menu-heading-${activeCategory.id}`} variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.2rem' } }}>{activeCategory.display_name}</Typography>{activeCategory.name_en && <Typography dir="ltr" sx={{ textAlign: 'start', fontSize: '.8rem', color: 'text.secondary', mb: 1 }}>{activeCategory.name_en}</Typography>}<ServiceHours category={activeCategory} />{!activeCategory.available_now && !activeCategory.service_hours && <Alert severity="info" sx={{ mt: 2 }}>هذا القسم غير متاح حالياً؛ يمكنكم تصفّح أصنافه.</Alert>}</Box>
            {count > 0 ? <Box sx={gridSx}>{visibleCategory.items.map(item => <MenuItemCard key={item.id} item={item} onSelect={openItem} />)}</Box>
              : <MindCard sx={{ textAlign: 'center', py: 6 }}><Typography variant="h2" sx={{ fontSize: '2.2rem' }}>{query.trim() ? 'ما لقينا صنف بهذا البحث' : 'ماكو أصناف بهذا القسم حالياً'}</Typography>{query.trim() && <><Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>جرّبوا اسماً أو مكوّناً آخر في هذا القسم.</Typography><Button variant="outlined" onClick={() => setQuery('')} sx={{ alignSelf: 'center' }}>مسح البحث</Button></>}</MindCard>}
          </Box>}
        </>}
      </Box>
    </MindSection>
    <MenuItemDialog item={chosen} category={chosenCategory} onClose={() => setSelectedId(null)} />
  </Box>;
}
