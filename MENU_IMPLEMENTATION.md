# Public café menu

`/menu` lives under PageShell and inherits the café theme, shared header/footer, MindSection and MindCard. All existing menu entry points now use internal React Router links. PageShell provides the route title/description and the shared responsive header-height variable used by the sticky category strip.

## Data and behavior

- Types: `src/types/menu.ts`. Runtime validation, local search, prices and availability labels: `src/services/menuData.ts`.
- `src/services/menu.ts` makes one complete `/menu` request through axiosClient, explicitly without credentials, with a 15-second timeout and AbortSignal. It reads the already-unwrapped JSON body and validates it. Global authentication defaults are untouched.
- The shared client defaults to `https://rb.minders-cafe.com/api` in development and production. Swap the commented URL lines in `src/services/axiosClient.ts` for Laragon, or override with `VITE_API_BASE_URL` (restart Vite after environment changes). A relative `/api` override selects the local Vite proxy during development.
- `src/hooks/useMenu.ts` cancels on unmount. Every new visit fetches fresh data; focus, visibility and pageshow refresh after a one-minute stale interval, with no polling. Failed refreshes discard stale availability and show retry.
- `src/pages/MenuPage.tsx` preserves backend ordering, filters locally, renders featured items from is_featured, and uses display_name for category headings. The horizontally scrollable category strip filters to a category and scrolls the catalogue below the two sticky bars.
- `src/components/menu/MenuItemCard.tsx` provides keyboard-operable cards, the details dialog, service hours, and image fallback. Images use image_url directly with contain, stable aspect ratio, lazy loading and asynchronous decoding. Prices are integer dinars. Backend available_now is authoritative; is_available false gets a sold-out label.
- Loading skeletons, retry, malformed response, empty menu, empty category, no search results, null image and failed image states are implemented. No ordering operations were added.

## Verification

- `node --test tests/menu.test.mjs tests/design-system.test.mjs` covers payload validation, Arabic/English/code/ingredient search, prices, availability, and the public request configuration/interceptor/cancellation contract, plus existing design-system checks.
- Browser-only fixtures in `tests/menu-preview.html` and `tests/fixtures/menu.ts` are isolated from the production entry. They do not supply fallback data to `/menu`. Harness modes: `?mode=loading`, `empty`, `error`, `invalid`, `retry`.
- Browser checks exercised populated desktop/mobile layouts, category selection, code search/no results/reset, service-hour and sold-out labels, broken/null images, keyboard Escape dismissal and restored focus, loading, empty, malformed data, failure and retry recovery. Mobile page width equalled scroll width; header/category bar offsets matched at 73px mobile and 91px desktop.
- The initial UI review used the unavailable Laragon API and verified the connection-error state. The API configuration has since been changed to select the production backend during development by default.
- Verified the production `/api/menu` response from the local computer with `Origin: http://localhost:5180`: HTTP 200, wildcard CORS, 14 categories and 116 items. The frontend runtime parser accepted the live response, and the first production WebP image returned HTTP 200. Use `/menu` for live testing; the separate `tests/menu-preview.html` harness intentionally uses fixtures.
- Production Vite build is checked using a temporary output directory to preserve existing tracked dist files. Rebuild normally before deployment.
