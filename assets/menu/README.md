# Menu export

Source: <https://mindmenu1.netlify.app/menu>

`menu.json` contains 14 categories and 116 published menu items. Arabic and English item names, original item codes, integer prices in Iraqi dinars (IQD), descriptions, ingredients, and category order are preserved. Categories have stable string IDs; each item links through `category_id`.

Images are saved directly beside the JSON. For example:

```json
{
  "code": "P-001",
  "category_id": "breakfast",
  "image": "/assets/menu/P-001.webp"
}
```

`/assets/menu/` is relative to the project root for this export: that example resolves to `assets/menu/P-001.webp`. When uploading to the backend, use the basename (`P-001.webp`) to match the file to the item, then replace `image` with the backend's returned path or URL. These files have not been wired into the React app's public routes.

- Import `categories` first, then `items`. `code` is the original unique item identifier.
- `excluded_items` separately preserves four items marked deleted in the published source (P-115 through P-118), including their images. They are not included in the 116 active items.
- `available` represents catalog availability. Breakfast additionally has daily `service_hours` of 09:00–12:00 in `Asia/Baghdad`; apply those hours when displaying current availability.
- `ingredients_text` preserves the original ingredient string; `ingredients` splits it into an array. Empty descriptions and ingredient lists remain empty.
- `brand_assets` points to the original logos, patterns, icons, and four embedded PNG graphics extracted from the source. Categories use inline SVG icons on the source site, rather than category photo files.
- `images.manifest.json` lists all 132 image files, their original URLs where applicable, sizes, and SHA-256 hashes. This includes 120 item images and 12 brand graphics. Every image reference in the export resolves to an existing file.

Verification compared all 116 exported item codes, Arabic/English names, prices, and displayed descriptions with the rendered live page. All 132 local image files were checked against the manifest.

To export again from the live site, run from the project root:

```powershell
node scripts/export-menu.mjs
```

This refreshes the JSON and referenced images in this directory. The exporter reads JSON literals from the site's HTML without executing its JavaScript, applies the published overrides, and rejects failed downloads or non-image responses.
