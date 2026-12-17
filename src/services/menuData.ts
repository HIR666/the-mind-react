import type { MenuCategory, MenuItem, MenuResponse } from '../types/menu';

const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const integer = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
const strings = (value: Record<string, unknown>, keys: string[]) => keys.every(key => typeof value[key] === 'string');
const booleans = (value: Record<string, unknown>, keys: string[]) => keys.every(key => typeof value[key] === 'boolean');
function validItem(item: unknown): item is MenuItem {
  return record(item) && strings(item, ['code', 'category_slug', 'name', 'name_en', 'description', 'ingredients_text', 'currency']) &&
    ['id', 'category_id', 'price', 'sort_order'].every(key => integer(item[key])) &&
    booleans(item, ['is_available', 'available_now', 'is_featured', 'is_quick_order']) &&
    ['image_path', 'image_url'].every(key => item[key] === null || typeof item[key] === 'string') &&
    ['image_width', 'image_height'].every(key => item[key] === null || integer(item[key])) &&
    Array.isArray(item.ingredients) && item.ingredients.every(value => typeof value === 'string');
}
function validCategory(category: unknown): category is MenuCategory {
  if (!record(category) || !strings(category, ['slug', 'name', 'name_en', 'display_name']) || !category.slug ||
    !['id', 'sort_order', 'items_count'].every(key => integer(category[key])) ||
    !booleans(category, ['is_active', 'available_now']) || !Array.isArray(category.items) || !category.items.every(validItem)) return false;
  const hours = category.service_hours;
  if (category.group_id !== undefined && category.group_id !== null && !integer(category.group_id)) return false;
  return (hours === null || (record(hours) && strings(hours, ['timezone', 'from', 'to']))) &&
    category.items.every(item => item.category_id === category.id && item.category_slug === category.slug);
}
/** Fail visibly on a malformed API body rather than silently showing a partial menu. */
export function parseMenuResponse(body: unknown): MenuResponse {
  if (!record(body) || !Array.isArray(body.data) || !body.data.every(validCategory) || !record(body.meta) ||
    typeof body.meta.currency !== 'string' || !integer(body.meta.category_count) || !integer(body.meta.item_count)) throw new Error('Invalid menu response');
  if (body.groups !== undefined && (!Array.isArray(body.groups) || !body.groups.every(group => record(group) &&
    integer(group.id) && strings(group, ['slug', 'name', 'name_en', 'icon']) && integer(group.sort_order) && typeof group.is_active === 'boolean') ||
    new Set(body.groups.map(group => group.id)).size !== body.groups.length || new Set(body.groups.map(group => group.slug)).size !== body.groups.length)) throw new Error('Invalid menu groups');
  const categories = body.data;
  const items = categories.flatMap(category => category.items);
  if (new Set(categories.map(category => category.slug)).size !== categories.length ||
    new Set(categories.map(category => category.id)).size !== categories.length ||
    new Set(items.map(item => item.id)).size !== items.length) throw new Error('Duplicate menu identifiers');
  return body as unknown as MenuResponse;
}
export function normalizeMenuSearch(value: string) {
  return value.normalize('NFKC').toLocaleLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').trim();
}
export function searchMenu(categories: MenuCategory[], query: string): MenuCategory[] {
  const terms = normalizeMenuSearch(query).split(/\s+/).filter(Boolean);
  return categories.map(category => ({ ...category, items: category.items.filter(item => {
    const text = normalizeMenuSearch([item.name, item.name_en, item.description, item.ingredients_text, ...item.ingredients, item.code].join(' '));
    return terms.every(term => text.includes(term));
  }) }));
}
export function menuPrice(item: Pick<MenuItem, 'price' | 'currency'>) {
  return `${new Intl.NumberFormat('en-IQ').format(item.price)} ${item.currency === 'IQD' ? 'د.ع' : item.currency}`;
}
export function availabilityLabel(item: Pick<MenuItem, 'is_available' | 'available_now'>) {
  return !item.is_available ? 'نفد حالياً' : !item.available_now ? 'غير متاح في هذا الوقت' : 'متاح حالياً';
}
