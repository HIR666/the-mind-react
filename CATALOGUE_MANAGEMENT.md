# Menu and board-game management

The React team workspace now includes `/admin/menu` and `/admin/boardgames`, using existing staff sessions and CSRF protection. Admin and staff roles can manage content. Booking and authentication behavior is preserved.

## Staff workflow

1. Menu / Groups: manage Arabic/English names, icons, visibility and order.
2. Menu / Categories: choose a group, public heading, order and optional service hours/timezone. Move categories by changing their group.
3. Menu / Items: choose a category and manage names, original code, integer IQD price, description, ingredients, availability, featured/quick-order flags, order and photo.
4. Board games: manage names, search aliases, classification, player count, approximate minutes, difficulty, description, artwork/photo and order. New games start as drafts. Enable publication to show them publicly.

The editors support Arabic RTL and English LTR, mobile layouts, image previews, inline validation, save notices and delete confirmation. Nonempty groups/categories cannot be deleted; move/delete the contents or hide the parent. Failed image uploads retain the saved record ID so retries cannot create duplicate records.

## Backend and deployment

Migration: `database/migrations/2026_12_17_000001_add_menu_groups_and_board_games.php` in the Laravel repository.

- `menu_groups`: unique slug, Arabic/English names, icon, order and active flag.
- `menu_categories.menu_group_id`: nullable foreign key with restricted deletion. Existing categories are assigned by slug, preserving IDs and items. Unknown existing categories go into Other.
- `board_games`: editable metadata, image attributes, publication flag and order. Demonstration entries are not promoted into verified inventory.
- Re-importing the bundled menu assigns previously ungrouped categories while preserving staff-assigned groups.

Deploy the backend first and run `php artisan migrate --force`. Ensure `php artisan storage:link` serves public uploads. Then build/deploy the frontend with the intended URL selected in `src/services/axiosClient.ts`. No production migration or deployment was performed; schema changes were applied to the isolated test database only.

`GET /api/menu` now includes `groups`, with `group_id` on categories. Hidden groups suppress their categories/items from all public menu reads. Public grouping no longer uses fixed category IDs. A fallback keeps ungrouped categories reachable during a rolling deployment.

Protected resources: `/api/admin/menu/groups`, `/api/admin/menu/categories`, `/api/admin/menu/items`, `/api/admin/boardgames`. Images use POST/DELETE `/{id}/image` for items and games. Paginated menu item lists are fully read by the admin client. Public `/api/boardgames` returns published records only. Public menu/game requests omit credentials.

The old `src/content/boardgames.ts` remains an archived demonstration module; the public page now shows managed published games, with loading/error/empty states and image fallback.

## Implementation map

- `src/pages/admin/AdminMenuPage.tsx`, `CatalogueManager.tsx`, `catalogueFields.ts`: bilingual management screens/editors.
- `src/services/catalogueAdmin.ts`: authenticated CRUD, pagination and images; `src/services/admin.ts` supplies existing CSRF headers.
- `src/content/menuGroups.ts`, `src/types/menu.ts`, `src/services/menuData.ts`, `MenuPage.tsx`, `MenuCategoryNavigation.tsx`: API-driven grouping.
- `src/services/boardgames.ts`, `src/pages/BoardGamesPage.tsx`: managed public games.
- Laravel MenuGroup/BoardGame models, resources, requests and controllers; migration, protected/public routes, import and visibility updates.

## Verification

- Laravel: 45 tests and 1,632 assertions passed. Includes schema-upgrade preservation, CRUD, foreign-key delete protection, hidden groups, publication, image lifecycle, validation, authorization, existing bookings/authentication and the three-query public menu limit.
- Frontend: all 7 Node tests passed, including managed-ID grouping and request credentials. ESLint, TypeScript and Vite production build passed. Temporary build output preserves tracked dist.
- Actual browser / React / Laravel / SQLite tests: created a group/category/item, edited group and price, uploaded and displayed an image publicly, checked blocked parent deletion, then deleted item/category/group. Created, published, unpublished and deleted a board game. Checked mobile editor width and Arabic/English forms. All test catalogue records were removed through the UI.
- Image removal/replacement and board-game image handling are additionally covered by Laravel integration tests. Production was not exercised.

For local browser tests, set backend process variables `DB_CONNECTION=sqlite`, `DB_DATABASE=E:/laragon/www/the-mind-laravel/storage/app/catalogue-e2e.sqlite`, `APP_ENV=catalogue-e2e`, `APP_URL=http://127.0.0.1:8012`, `SESSION_DRIVER=file`, `SESSION_COOKIE=catalogue_e2e_session`, `SESSION_DOMAIN=null`, `SESSION_SECURE_COOKIE=false`, `SESSION_SAME_SITE=lax`, `CACHE_STORE=file`, `FRONTEND_ORIGINS=http://127.0.0.1:5182`, and clear DB_URL for this process. Run `php tests/setup-catalogue-e2e.php`, then `php artisan serve --host=127.0.0.1 --port=8012 --no-reload`. The setup script refuses any database other than the isolated path, including cached configuration mismatches. For the isolated browser test only, temporarily select `http://127.0.0.1:8012/api` in `src/services/axiosClient.ts`, start Vite on port 5182, and restore your selected backend afterward. The test-only account is defined in the guarded setup script, never in application seeders.
