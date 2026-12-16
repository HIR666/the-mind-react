// Synthetic records used only by automated tests and the isolated browser harness.
import type { MenuItem, MenuResponse } from '../../src/types/menu';
const item: MenuItem = {
  id: 1, code: 'TEST-001', category_id: 1, category_slug: 'breakfast', name: 'فطور تجريبي', name_en: 'Test Breakfast',
  description: 'وصف تجريبي لاختبار عرض المنيو.', ingredients_text: 'بيض، جبن', ingredients: ['بيض', 'جبن'],
  price: 6750, currency: 'IQD', image_path: null, image_url: '/src/assets/logo.png', image_width: 200, image_height: 128,
  is_available: true, available_now: false, is_featured: true, is_quick_order: false, sort_order: 0,
};
export const menuFixture: MenuResponse = {
  data: [
    { id: 1, slug: 'breakfast', name: 'فطور', name_en: 'Breakfast', display_name: 'الفطور', sort_order: 0, is_active: true,
      service_hours: { timezone: 'Asia/Baghdad', from: '09:00', to: '12:00' }, available_now: false, items_count: 2,
      items: [item, { ...item, id: 2, code: 'TEST-002', name: 'صنف نفد تجريبي', name_en: 'Sold Out Test', image_url: '/deliberately-missing-menu-image.webp', is_available: false, is_featured: false }] },
    { id: 11, slug: 'coffee', name: 'قهوة', name_en: 'Coffee', display_name: 'القهوة', sort_order: 1, is_active: true,
      service_hours: null, available_now: true, items_count: 1,
      items: [{ ...item, id: 3, category_id: 11, category_slug: 'coffee', code: 'TEST-003', name: 'قهوة تجريبية', name_en: 'Test Coffee', ingredients: ['قهوة'], ingredients_text: 'قهوة', image_url: null, available_now: true, is_featured: false }] },
  ], meta: { currency: 'IQD', category_count: 2, item_count: 3 },
};
