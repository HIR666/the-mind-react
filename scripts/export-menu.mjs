import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'assets', 'menu');
const sourceUrl = 'https://mindmenu1.netlify.app/menu';
const imageBase = '/assets/menu/';

// Read JSON literals without executing any JavaScript from the remote site.
function readJsonConstant(html, name) {
  const marker = `const ${name}=`;
  const start = html.indexOf(marker);
  assert(start >= 0, `Missing menu constant: ${name}`);
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (let i = start + marker.length; i < html.length; i++) {
    const char = html[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === '{') depth++;
    else if (char === '}' && --depth === 0) {
      return JSON.parse(html.slice(start + marker.length, i + 1));
    }
  }
  throw new Error(`Unterminated menu constant: ${name}`);
}

const categoryDetails = [
  ['الفطور', 'breakfast', 'Breakfast', 'الفطور الصباحي'],
  ['بايتس ويا اللعب', 'bites', 'Bites', 'لقيمات ويا اللعب'],
  ['الساندويشات', 'sandwiches', 'Sandwiches', 'الساندويشات'],
  ['البركر', 'burgers', 'Burgers', 'البرغر'],
  ['ستيك وريزو', 'steak-and-rizo', 'Steak & Rizo', 'ستيك وريزو'],
  ['البيتزا', 'pizza', 'Pizza', 'البيتزا'],
  ['الباستا', 'pasta', 'Pasta', 'الباستا'],
  ['السلطات', 'salads', 'Salads', 'السلطات'],
  ['الفرايز', 'fries', 'Fries', 'الفرايز'],
  ['مشروبات', 'drinks', 'Drinks', 'المشروبات'],
  ['القهوة', 'coffee', 'Coffee', 'القهوة'],
  ['الساخنة', 'hot-drinks', 'Hot Drinks', 'المشروبات الساخنة'],
  ['الحلو', 'desserts', 'Desserts', 'الحلو'],
  ['الأراكيل', 'hookah', 'Hookah', 'النركيلة'],
];

async function fetchBytes(url) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      assert(response.ok, `HTTP ${response.status} fetching ${url}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

function imageType(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  throw new Error('Downloaded content is not a supported image');
}

const sourceFileIndex = process.argv.indexOf('--source-file');
const html = sourceFileIndex >= 0
  ? await fs.readFile(path.resolve(process.argv[sourceFileIndex + 1]), 'utf8')
  : (await fetchBytes(sourceUrl)).toString('utf8');
const data = readJsonConstant(html, 'D');
const published = readJsonConstant(html, 'PRE');
const config = published.cfg ?? {};
const overrides = published.ov ?? {};
const sourceCategories = [...new Set(data.items.map(item => item.sec))];
const categoryOrder = config.secOrder?.length ? [...config.secOrder] : [...sourceCategories];
const baseItems = data.items.map(item => ({ ...item, ...overrides[item.code] }));
for (const [code, override] of Object.entries(overrides)) {
  if (override?.new && !baseItems.some(item => item.code === code)) {
    baseItems.push({ code, avail: true, desc: '', ing: '', img: data.brain, ...override });
  }
}
for (const item of baseItems) if (!categoryOrder.includes(item.sec)) categoryOrder.push(item.sec);
const categories = categoryOrder.map((name, index) => {
  const details = categoryDetails.find(row => row[0] === name);
  assert(details, `Add metadata for new category: ${name}`);
  return {
    id: details[1],
    name,
    name_en: details[2],
    display_name: config.secCopy?.[name]?.title ?? details[3],
    sort_order: index + 1,
    hidden: (config.hidden ?? []).includes(name),
    ...(details[1] === 'breakfast' ? {
      service_hours: {
        timezone: 'Asia/Baghdad',
        from: `${String(config.bf?.from ?? 9).padStart(2, '0')}:00`,
        to: `${String(config.bf?.to ?? 12).padStart(2, '0')}:00`,
      },
    } : {}),
  };
});

const imageJobs = new Map();
function registerImage(source, inlineName) {
  assert.equal(typeof source, 'string');
  const inline = source.startsWith('data:');
  const url = inline ? source : new URL(source, sourceUrl).href;
  const filename = inline ? inlineName : path.posix.basename(new URL(url).pathname);
  assert(filename && /^[a-zA-Z0-9_.-]+$/.test(filename), `Unsafe image filename: ${filename}`);
  const existing = imageJobs.get(filename);
  assert(!existing || existing.url === url, `Image filename collision: ${filename}`);
  imageJobs.set(filename, { filename, url, inline });
  return imageBase + filename;
}

const items = [];
const excludedItems = [];
const featured = config.stars ?? ['P-009', 'P-010', 'P-029', 'P-038', 'P-032', 'P-079', 'P-076', 'HK-EN'];
const quickOrder = config.quick ?? ['P-112', 'P-097', 'P-108'];
baseItems.forEach((item, index) => {
  const category = categories.find(row => row.name === item.sec);
  assert(category);
  const reasons = [];
  if (item.del) reasons.push('deleted_in_published_menu');
  if (item.avail === false) reasons.push('unavailable_in_published_menu');
  if (category.hidden) reasons.push('category_hidden_in_published_menu');
  const normalized = {
    code: item.code,
    category_id: category.id,
    name: item.name,
    name_en: item.en ?? '',
    description: item.desc ?? '',
    ingredients_text: item.ing ?? '',
    ingredients: (item.ing ?? '').split('·').map(part => part.trim()).filter(Boolean),
    price: item.price,
    image: registerImage(item.img),
    image_width: item.w ?? null,
    image_height: item.h ?? null,
    available: item.avail !== false && !item.del && !category.hidden,
    sort_order: item.ord ?? index,
    featured: featured.includes(item.code),
    quick_order: quickOrder.includes(item.code),
  };
  assert(Number.isInteger(normalized.price) && normalized.price >= 0, `Invalid price: ${item.code}`);
  if (reasons.length) excludedItems.push({ ...normalized, exclusion_reasons: reasons });
  else items.push(normalized);
});
items.sort((a, b) => categories.findIndex(c => c.id === a.category_id) - categories.findIndex(c => c.id === b.category_id) || a.sort_order - b.sort_order);
for (const category of categories) category.item_count = items.filter(item => item.category_id === category.id).length;
const brandAssets = {};
for (const key of ['logo', 'logoW', 'cupW', 'cup', 'brain', 'brainW', 'patB', 'patW']) {
  if (data[key]) brandAssets[key] = registerImage(data[key]);
}
brandAssets.fills = (data.fills ?? []).map((source, index) => registerImage(source, `fill-${index + 1}.png`));

await fs.mkdir(output, { recursive: true });
const jobs = [...imageJobs.values()];
const manifest = [];
let next = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < jobs.length) {
    const job = jobs[next++];
    const bytes = job.inline
      ? Buffer.from(job.url.slice(job.url.indexOf(',') + 1), 'base64')
      : await fetchBytes(job.url);
    const contentType = imageType(bytes);
    await fs.writeFile(path.join(output, job.filename), bytes);
    manifest.push({
      filename: job.filename,
      path: imageBase + job.filename,
      source_url: job.inline ? null : job.url,
      embedded_in_source: job.inline,
      content_type: contentType,
      bytes: bytes.length,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    });
    if (manifest.length % 20 === 0) console.log(`Downloaded ${manifest.length}/${jobs.length} images`);
  }
}));

const exportedAt = new Date().toISOString();
const menu = {
  schema_version: 1,
  source_url: sourceUrl,
  exported_at: exportedAt,
  currency: 'IQD',
  price_unit: 'Iraqi dinar',
  image_base_path: imageBase,
  category_count: categories.length,
  item_count: items.length,
  excluded_item_count: excludedItems.length,
  categories,
  items,
  excluded_items: excludedItems,
  brand_assets: brandAssets,
};
assert.equal(new Set(baseItems.map(item => item.code)).size, baseItems.length, 'Duplicate item codes');
assert.equal(items.length + excludedItems.length, baseItems.length);
for (const item of [...items, ...excludedItems]) {
  assert(manifest.some(image => image.path === item.image), `Missing image: ${item.code}`);
  assert((await fs.stat(path.join(output, path.posix.basename(item.image)))).size > 0);
}
await fs.writeFile(path.join(output, 'menu.json'), JSON.stringify(menu, null, 2) + '\n', 'utf8');
await fs.writeFile(path.join(output, 'images.manifest.json'), JSON.stringify({
  source_url: sourceUrl,
  exported_at: exportedAt,
  image_count: manifest.length,
  images: manifest.sort((a, b) => a.filename.localeCompare(b.filename)),
}, null, 2) + '\n', 'utf8');
console.log(JSON.stringify({ categories: categories.length, items: items.length, excluded_items: excludedItems.length, images: manifest.length, output }, null, 2));
