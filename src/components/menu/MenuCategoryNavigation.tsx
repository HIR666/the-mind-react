import { CakeOutlined, LocalBarOutlined, LocalCafeOutlined, RestaurantOutlined, TapasOutlined } from '@mui/icons-material';
import { Box, Button, Container, Stack, SvgIcon, Tab, Tabs, Typography } from '@mui/material';
import { useLayoutEffect, useRef, type Ref } from 'react';
import { groupCategories, type NavigationMenuGroup, type MenuGroupId } from '../../content/menuGroups';
import type { MenuCategory } from '../../types/menu';

function HookahIcon() {
  return <SvgIcon><g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l-1 3h-4L9 3Zm3 3v8m-4 0h8l2 4c1 2-1 3-6 3s-7-1-6-3l2-4Zm-1-5h10" /><path d="M15 12c6-1 7 1 7 4s-3 3-3 0V8m0 0V6" /></g></SvgIcon>;
}

const icons = {
  food: RestaurantOutlined,
  'cold-drinks': LocalBarOutlined,
  coffee: LocalCafeOutlined,
  bites: TapasOutlined,
  desserts: CakeOutlined,
  hookah: HookahIcon,
};

interface MenuCategoryNavigationProps {
  navigationRef: Ref<HTMLElement>;
  categories: MenuCategory[];
  groups: NavigationMenuGroup[];
  activeGroupId: MenuGroupId;
  activeCategoryId?: number;
  onGroupChange: (groupId: MenuGroupId) => void;
  onCategoryChange: (categoryId: number) => void;
}

function revealSelection(row: HTMLElement | null, selector: string) {
  const selected = row?.querySelector<HTMLElement>(selector);
  if (!row || !selected) return;
  const bounds = row.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  const delta = item.left < bounds.left ? item.left - bounds.left - 4
    : item.right > bounds.right ? item.right - bounds.right + 4 : 0;
  if (delta) row.scrollBy({ left: delta, behavior: 'auto' });
}

export function MenuCategoryNavigation({ navigationRef, groups: menuGroups, categories, activeGroupId, activeCategoryId, onGroupChange, onCategoryChange }: MenuCategoryNavigationProps) {
  const parentRow = useRef<HTMLDivElement>(null);
  const childTabs = useRef<HTMLDivElement>(null);
  const activeGroup = menuGroups.find(group => group.id === activeGroupId)!;
  const children = groupCategories(categories, activeGroupId, menuGroups);
  const hasChildSelector = activeGroup.categoryIds.length > 1 && children.length > 0;

  useLayoutEffect(() => {
    const childRow = childTabs.current?.querySelector<HTMLElement>('.MuiTabs-scroller') ?? null;
    const reveal = () => {
      revealSelection(parentRow.current, '[aria-pressed="true"]');
      revealSelection(childRow, '[aria-selected="true"]');
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    if (parentRow.current) observer.observe(parentRow.current);
    if (childRow) observer.observe(childRow);
    return () => observer.disconnect();
  }, [activeGroupId, activeCategoryId, hasChildSelector]);

  return <Box component="nav" ref={navigationRef} aria-label="مجموعات وأقسام المنيو" sx={{
    position: 'sticky', top: 'var(--mind-header-height, 0px)', zIndex: 1090,
    bgcolor: 'background.default', borderBlock: '1px solid', borderColor: 'divider',
  }}>
    <Container>
      <Stack ref={parentRow} direction="row" gap={{ xs: .5, sm: 1 }} sx={{
        overflowX: 'auto', overscrollBehaviorX: 'contain', py: 1, scrollbarWidth: 'thin',
        '& > *': { flexShrink: 0 },
      }}>
        {menuGroups.map(group => {
          const Icon = icons[group.icon as keyof typeof icons] ?? RestaurantOutlined;
          const active = activeGroupId === group.id;
          const available = groupCategories(categories, group.id, menuGroups).length > 0;
          return <Button key={group.id} id={`menu-group-${group.id}`} type="button"
            aria-label={`${group.label} — ${group.labelAr}`} aria-pressed={active} aria-controls="menu-category-panel"
            disabled={!available} onClick={() => onGroupChange(group.id)} sx={{
              flex: { xs: '0 0 auto', md: '1 0 auto' }, minWidth: { xs: 94, sm: 110 },
              px: 1, py: 1, gap: .75, flexDirection: 'column', whiteSpace: 'nowrap',
              color: active ? 'primary.main' : 'text.secondary',
              bgcolor: active ? 'action.selected' : 'transparent',
              '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: -3 },
            }}>
            <Box component="span" sx={{
              display: 'grid', placeItems: 'center', width: 44, height: 44,
              border: '1.5px solid', borderColor: active ? 'primary.main' : 'divider', borderRadius: '50%',
              bgcolor: active ? 'primary.main' : 'background.paper', color: active ? 'primary.contrastText' : 'inherit',
              transition: 'background-color 180ms ease, color 180ms ease',
            }}><Icon aria-hidden /></Box>
            <Typography component="span" dir="ltr" sx={{ fontSize: { xs: '.65rem', sm: '.72rem' }, fontWeight: 800, letterSpacing: '.04em', lineHeight: 1.5 }}>{group.label}</Typography>
          </Button>;
        })}
      </Stack>
      {hasChildSelector && <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        <Tabs ref={childTabs} value={activeCategoryId ?? false} onChange={(_, id: number) => onCategoryChange(id)}
          variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile aria-label={`أقسام ${activeGroup.labelAr}`}
          sx={{ minHeight: 50, '& .MuiTabs-scroller': { scrollPaddingInline: 8 }, '& .MuiTabs-indicator': { height: 3 }, '& .MuiTab-root': { minHeight: 50, minWidth: 88, px: 2, fontWeight: 800, '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: -4 } } }}>
          {children.map(category => <Tab key={category.id} id={`menu-category-tab-${category.id}`} value={category.id}
            label={category.display_name} aria-controls="menu-category-panel" />)}
        </Tabs>
      </Box>}
    </Container>
  </Box>;
}
