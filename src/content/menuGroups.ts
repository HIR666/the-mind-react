import type { MenuCategory, MenuResponse } from '../types/menu';
export type MenuGroupId = string;
export interface NavigationMenuGroup { id: string; label: string; labelAr: string; icon: string; categoryIds: number[] }
export function buildMenuGroups(menu: MenuResponse | null): NavigationMenuGroup[] {
  if (!menu) return [];
  const groups = (menu.groups ?? []).filter(group => group.is_active).map(group => ({
    id: group.slug, label: group.name_en || group.name, labelAr: group.name, icon: group.icon,
    categoryIds: menu.data.filter(category => category.group_id === group.id).map(category => category.id),
  }));
  const assigned = new Set(groups.flatMap(group => group.categoryIds));
  const remaining = menu.data.filter(category => !assigned.has(category.id));
  if (remaining.length) groups.push({ id: '__ungrouped', label: 'OTHER', labelAr: 'أقسام أخرى', icon: 'food', categoryIds: remaining.map(category => category.id) });
  return groups;
}
export function groupCategories(categories: MenuCategory[], groupId: MenuGroupId, groups: NavigationMenuGroup[]) {
  const ids = groups.find(group => group.id === groupId)?.categoryIds ?? [];
  return ids.flatMap(id => { const category = categories.find(candidate => candidate.id === id); return category ? [category] : []; });
}
export function selectedGroupCategory(categories: MenuCategory[], groupId: MenuGroupId, preferredId: number | undefined, groups: NavigationMenuGroup[]) {
  const children = groupCategories(categories, groupId, groups);
  return children.find(category => category.id === preferredId) ?? children[0];
}
