# The Mind — venue website and team workspace

React 18, TypeScript, Vite and MUI. The public website is Arabic/RTL.
The admin workspace is dark-first, Arabic/English, with RTL/LTR switching scoped
only to `/admin/*`. It reuses the site's night theme, fonts, logo and design tokens.

## Local setup

```sh
npm install
npm run dev
```

Open `http://localhost:5180` for the public site. Development uses the production
API by default, including the public menu. To use Laragon, swap the commented URL
lines in `src/services/axiosClient.ts` or set
`VITE_API_BASE_URL=http://the-mind-laravel.test/api` in `.env.local`. Restart Vite
after changing environment files. With the Laragon URL selected, admin routes
redirect to `http://the-mind-laravel.test:5180/admin/login` for local cookie
authentication. Run Laragon at `http://the-mind-laravel.test` (PHP 8.4, MySQL
database `the-mind`). The optional relative `/api` override uses Vite's local
Laragon proxy; it does not select the production API.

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
The client uses `https://rb.minders-cafe.com/api` in both development and production.
`VITE_API_BASE_URL` overrides the selected URL at Vite startup/build time, including
in production builds. Leave it unset to switch between the production and local
URL lines by commenting them in `src/services/axiosClient.ts`. Public menu and
booking requests explicitly omit credentials. Staff authentication uses the
configured backend's session policy; use the deployed frontend for production
staff sessions. With Laragon selected, the local admin frontend uses the same
hostname on port 5180 and Laravel CORS must allow
`http://the-mind-laravel.test:5180`. `src/services/admin.ts` owns session bootstrap, login/logout,
booking queries, updates and CSV export. Authentication uses Laravel HTTP-only
session cookies and CSRF tokens kept in memory. No login token/password is stored
in localStorage or sessionStorage. Login is rate-limited server-side, and all
private endpoints enforce staff roles. Expired sessions return to login.

For production, run `npm ci` and `npm run build`, then deploy **the contents of
`dist/`** at `https://minders-cafe.com` (optionally also `https://www.minders-cafe.com`).
The production API is `https://rb.minders-cafe.com/api`; the admin login is
`https://minders-cafe.com/admin/login`. No API reverse proxy or frontend environment
variable is needed. Both frontend and API must use HTTPS for session authentication.
The local admin hostname redirect is disabled in production builds.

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

Deploy `dist/` after configuring the API proxy. `public/_redirects` and `vercel.json`
provide SPA fallbacks for direct frontend routes, including `/admin/login`.


Local admin login uses http://the-mind-laravel.test:5180/admin/login with the direct Laravel API URL. Vite explicitly allows this hostname; session cookies remain HttpOnly and SameSite=Lax. The dev-only redirect preserves the requested admin path.
