export interface MenuItem {
  id: number;
  code: string;
  category_id: number;
  category_slug: string;
  name: string;
  name_en: string;
  description: string;
  ingredients_text: string;
  ingredients: string[];
  price: number;
  currency: string;
  image_path: string | null;
  image_url: string | null;
  image_width: number | null;
  image_height: number | null;
  is_available: boolean;
  available_now: boolean;
  is_featured: boolean;
  is_quick_order: boolean;
  sort_order: number;
}
export interface MenuGroup { id: number; slug: string; name: string; name_en: string; icon: string; sort_order: number; is_active: boolean }
export interface MenuCategory {
  group_id?: number | null;
  id: number;
  slug: string;
  name: string;
  name_en: string;
  display_name: string;
  sort_order: number;
  is_active: boolean;
  service_hours: { timezone: string; from: string; to: string } | null;
  available_now: boolean;
  items_count: number;
  items: MenuItem[];
}
export interface MenuResponse {
  groups?: MenuGroup[];
  data: MenuCategory[];
  meta: { currency: string; category_count: number; item_count: number };
}
