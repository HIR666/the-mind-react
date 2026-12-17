import type { CatalogueKind } from '../../services/catalogueAdmin';
export interface EditorField {
  key: string; ar: string; en: string; type?: 'number' | 'multiline' | 'switch' | 'select' | 'time'; required?: boolean;
  options?: { value: string | number; ar: string; en: string }[]; hintAr?: string; hintEn?: string;
}
const identity: EditorField[] = [
  { key: 'name', ar: 'الاسم بالعربية', en: 'Arabic name', required: true },
  { key: 'name_en', ar: 'الاسم بالإنجليزية', en: 'English name' },
];
const slug: EditorField = { key: 'slug', ar: 'معرّف الرابط', en: 'URL identifier', required: true, hintAr: 'حروف إنجليزية صغيرة وأرقام وشرطات، مثل hot-drinks', hintEn: 'Lowercase letters, numbers and hyphens, e.g. hot-drinks' };
const order: EditorField = { key: 'sort_order', ar: 'ترتيب العرض', en: 'Display order', type: 'number', hintAr: 'الأرقام الأصغر تظهر أولاً', hintEn: 'Lower numbers appear first' };
const active: EditorField = { key: 'is_active', ar: 'ظاهر في المنيو', en: 'Visible on the menu', type: 'switch' };
const option = (value: string, ar: string, en: string) => ({ value, ar, en });
export const fields: Record<CatalogueKind, EditorField[]> = {
  groups: [...identity, slug, { key: 'icon', ar: 'الأيقونة', en: 'Icon', type: 'select', options: [option('food','الأكل','Food'),option('coffee','القهوة','Coffee'),option('cold-drinks','مشروبات باردة','Cold drinks'),option('bites','لقيمات','Bites'),option('desserts','الحلو','Desserts'),option('hookah','النركيلة','Hookah')] }, order, active],
  categories: [...identity, { key: 'display_name', ar: 'العنوان الظاهر للزوار', en: 'Public heading', required: true }, slug,
    { key: 'menu_group_id', ar: 'المجموعة الرئيسية', en: 'Menu group', type: 'select', required: true }, order, active,
    { key: 'has_hours', ar: 'تقديم في أوقات محددة', en: 'Limit to service hours', type: 'switch' },
    { key: 'hours_from', ar: 'من الساعة', en: 'From time', type: 'time' }, { key: 'hours_to', ar: 'إلى الساعة', en: 'Until time', type: 'time' },
    { key: 'hours_timezone', ar: 'المنطقة الزمنية', en: 'Timezone', hintAr: 'مثال: Asia/Baghdad', hintEn: 'Example: Asia/Baghdad' }],
  items: [...identity, { key: 'code', ar: 'رمز الصنف', en: 'Item code', required: true, hintAr: 'رمز فريد مثل P-001', hintEn: 'A unique code such as P-001' },
    { key: 'category_id', ar: 'القسم', en: 'Category', type: 'select', required: true }, { key: 'price', ar: 'السعر بالدينار العراقي', en: 'Price in Iraqi dinars', type: 'number', required: true },
    { key: 'description', ar: 'الوصف', en: 'Description', type: 'multiline' }, { key: 'ingredients', ar: 'المكوّنات — كل مكوّن بسطر', en: 'Ingredients — one per line', type: 'multiline' }, order,
    { key: 'is_available', ar: 'متوفر', en: 'Available', type: 'switch' }, { key: 'is_featured', ar: 'ضمن الأكثر طلباً', en: 'Featured item', type: 'switch' },
    { key: 'is_quick_order', ar: 'صنف سريع', en: 'Quick-order flag', type: 'switch' }],
  boardgames: [...identity, slug, { key: 'aliases', ar: 'أسماء إضافية للبحث', en: 'Search aliases' },
    { key: 'category', ar: 'التصنيف', en: 'Category', type: 'select', required: true, options: [option('family','عائلية','Family'),option('party','للمجموعة','Party'),option('strategy','استراتيجية','Strategy'),option('classic','كلاسيكية','Classic'),option('cooperative','تعاونية','Cooperative')] },
    { key: 'players', ar: 'عدد اللاعبين', en: 'Players', required: true, hintAr: 'مثال: 2–6', hintEn: 'Example: 2–6' }, { key: 'minutes', ar: 'المدة التقريبية بالدقائق', en: 'Approximate minutes', required: true, hintAr: 'مثال: 15–30', hintEn: 'Example: 15–30' },
    { key: 'difficulty', ar: 'المستوى', en: 'Difficulty', type: 'select', required: true, options: [option('سهلة','سهلة','Easy'),option('متوسطة','متوسطة','Medium'),option('صعبة','صعبة','Hard')] },
    { key: 'description', ar: 'الوصف', en: 'Description', type: 'multiline' },
    { key: 'art', ar: 'الرسم عند عدم وجود صورة', en: 'Illustration when no photo is supplied', type: 'select', options: [option('cards','أوراق','Cards'),option('chess','شطرنج','Chess'),option('blocks','قطع خشبية','Blocks'),option('map','خريطة','Map')] }, order,
    { key: 'is_published', ar: 'منشورة في صفحة الألعاب', en: 'Published on the games page', type: 'switch' }],
};
