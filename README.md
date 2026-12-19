# The Mind — venue website and team workspace

React 18, TypeScript, Vite and MUI. The public website is Arabic/RTL.
Consent-gated production analytics configuration and verification: [Meta Pixel](META_PIXEL.md).
The admin workspace is dark-first, Arabic/English, with RTL/LTR switching scoped
only to `/admin/*`. It reuses the site's night theme, fonts, logo and design tokens.

## Local setup

```sh
npm install
npm run dev
```

Open `http://localhost:5180` for the public site and
`http://localhost:5180/admin/login` for the dashboard. Select the backend by
commenting/uncommenting the URL constants in `src/services/axiosClient.ts`.
That is the only backend selector for both local development and production.
Vite automatically restarts when this file changes. Local requests go through
Vite to the selected backend so session cookies work with either Laragon or the
live API. There is no second proxy target or environment variable to update.

The school booking form always posts to the backend. On success it shows a receipt
and booking reference. It displays Laravel field errors and never opens WhatsApp.
A booking is a request, not an automatic confirmation. Staff review it separately.

## Admin workspace

- `/admin/login`: email/password sign-in for existing `admin` or `staff` accounts.
- `/admin/`: totals, pending requests, confirmed visits and recent submissions.
- `/admin/bookings`: searchable, paginated submissions with status/date filters.
- Detail drawer: contact information, school and internal notes, pricing,
  confirmation date/time, decline with reason, complete/cancel and filtered CSV export.
- The language switcher persists Arabic/English on this browser. Direction and
  document language reset to Arabic/RTL when leaving the admin area. Numbers use 0–9.
- Mobile uses booking cards and compact navigation; desktop uses a sidebar and table.

Create the first account in the **Laravel folder** with PHP 8.4:

```sh
php artisan staff:create your@email.com --name="Your name" --role=admin
```

The command securely prompts for a strong password. No default account or password
is shipped. Tests create temporary accounts only and clean them up afterward.
The existing Filament panel is still available separately on the Laravel host;
the new React workspace is on the frontend origin at `/admin/`.

## API configuration

All application requests use `src/services/axiosClient.ts`. The client unwraps
successful response bodies and dispatches the existing `tdelta:api-response` event.
The active `defaultApiBaseUrl` constant in that file selects the backend for both
development and production. Keep one exported URL declaration active and the
other commented. All services use relative endpoint paths on the shared client.
Public menu, board-game and booking requests omit credentials; admin requests
keep session credentials and the existing CSRF token.

`src/services/admin.ts` handles session bootstrap, login/logout, queries,
updates and exports. Tokens remain in memory and passwords are not stored.
During `npm run dev`, Vite forwards requests under `/__mind_api/` to that selected
URL. It scopes cookies to that backend's local path, preserves HttpOnly, and
adapts their attributes for local HTTP. Switching backends keeps their sessions
separate. CSRF tokens are still checked by Laravel, and HTTPS upstream certificate
validation remains enabled. This transport exists only in the development server;
the live backend's cookie settings do not change. Local access to the live API
uses real production data.

Production builds call the selected backend directly. Laravel must allow the
deployed frontend origin and use suitable session cookies for that origin.

For production, activate `https://rb.minders-cafe.com/api` in `axiosClient.ts`,
run `npm ci` and `npm run build`, then deploy **the contents of
`dist/`** at `https://minders-cafe.com` (optionally also `https://www.minders-cafe.com`).
The production API is `https://rb.minders-cafe.com/api`; the admin login is
`https://minders-cafe.com/admin/login`. No API reverse proxy or frontend environment
variable is needed. Both frontend and API must use HTTPS for session authentication.
The production URL is compiled into the build: changing it requires rebuilding
and redeploying. Local development works at `http://localhost:5180` with either
selected backend and does not redirect the admin hostname.

On Laravel, use `deploy/production.env.example` as the server `.env` template and
follow `deploy/PRODUCTION.md` in the backend project. It includes exact apex/www
CORS origins, Secure/HttpOnly session cookies, database/SMTP setup, migrations,
asset publishing, a queue worker, scheduler and first-admin creation. Preserve
the server's APP_KEY on later deployments; keep local Laragon settings local.

The frontend build includes `.htaccess` for Apache/LiteSpeed SPA routing. Include
that hidden file when uploading `dist/` so `/admin/login` works on direct visits.
Netlify `_redirects` and Vercel's SPA rewrite are also retained. The backend
subdomain keeps its Laravel `public/` document root and its own `.htaccess`.

## Venue configuration and routes

Editable venue details live in `src/config.ts`; Arabic copy is under `src/content/`.
School prices, group sizes and grades are validated independently on Laravel.

| Route | Purpose |
| --- | --- |
| `/` | Venue landing page |
| `/school` | School program overview |
| `/school/program` | Morning timeline |
| `/school/book` | Backend booking form and receipt |
| `/student` | Student landing/countdown |
| `/student/day` | Student day timeline |
| `/student/permission` | Printable permission slip |
| `/admin/login` | Team sign-in |
| `/admin/` | Team dashboard |
| `/admin/bookings` | Submissions and booking management |

## Verification

```sh
npx tsc -b
npm run lint
npm run build
```

Backend: run `php artisan test` in the Laravel folder. The suite covers login,
logout, staff authorization, rate limits, booking validation, search/filtering,
pagination, lifecycle changes, CSV content, notifications and privacy cleanup.
Real browser verification covers public validation/receipt, authenticated list,
confirmation, staff notes, CSV download, search, session reload, logout and Arabic/
English direction changes at desktop/mobile sizes. Synthetic browser data is removed.

Deploy `dist/` after selecting the intended backend URL. `public/_redirects` and `vercel.json`
provide SPA fallbacks for direct frontend routes, including `/admin/login`.


Local admin login uses http://localhost:5180/admin/login and calls the backend selected in axiosClient.ts.
