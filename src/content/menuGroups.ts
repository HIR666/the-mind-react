import type { MenuCategory } from '../types/menu';

// Navigation only: all category names, items and availability still come from the API.
export const menuGroups = [
  { id: 'food', label: 'FOOD', labelAr: 'الأكل', categoryIds: [1, 3, 4, 5, 6, 7, 8, 9] },
  { id: 'cold-drinks', label: 'COLD DRINKS', labelAr: 'مشروبات باردة', categoryIds: [10] },
  { id: 'coffee', label: 'COFFEE', labelAr: 'القهوة', categoryIds: [11, 12] },
  { id: 'bites', label: 'BITES', labelAr: 'لقيمات', categoryIds: [2] },
  { id: 'desserts', label: 'DESSERTS', labelAr: 'الحلو', categoryIds: [13] },
  { id: 'hookah', label: 'HOOKAH', labelAr: 'النركيلة', categoryIds: [14] },
] as const;

export type MenuGroupId = typeof menuGroups[number]['id'];

export function groupCategories(categories: MenuCategory[], groupId: MenuGroupId): MenuCategory[] {
  const group = menuGroups.find(candidate => candidate.id === groupId)!;
  const byId = new Map(categories.map(category => [category.id, category]));
  return group.categoryIds.flatMap(id => {
    const category = byId.get(id);
    return category ? [category] : [];
  });
}

export function selectedGroupCategory(categories: MenuCategory[], groupId: MenuGroupId, preferredId?: number): MenuCategory | undefined {
  const children = groupCategories(categories, groupId);
  return children.find(category => category.id === preferredId) ?? children[0];
}
