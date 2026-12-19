# Meta Pixel

## Configuration and deployment

Vite reads `VITE_META_PIXEL_ID=1733964941667497` from committed `.env.production`
for the existing `npm ci` / `npm run build` / upload `dist/` workflow. The ID is
public, not a secret. `.env.example` also documents it. No CI workflow exists in
this checkout; Vercel and other production builders read `.env.production` too.
Hosting environment variables and `.env.local` can override this value: verify
the build environment. Rebuild after changing it. Missing/invalid ID disables
tracking. Only production mode builds on `minders-cafe.com` and
`www.minders-cafe.com` track. Development, tests, preview hostnames and other modes
are disabled. Local consent UI remains available for testing.

Upload the existing SPA routing files with the build as described in README.
There are no Laravel changes, extra endpoints, database changes or Conversions API.
No deployment has been performed.

## Consent and privacy

The public footer's “Privacy & marketing settings” reopens a compact, nonmodal
MUI banner. It appears on first visit with Arabic/English copy and equally sized
accept/reject buttons; accept uses the primary fill and reject is outlined.
“التفاصيل / Details” opens a dialog with the technical
explanation, Meta's privacy policy and withdrawal information. Returning from
details makes no consent decision; tracking stays off until acceptance.
Preference is stored in `the-mind-marketing-consent-v1`;
storage failures fall back to the current session. Cross-tab changes are applied.
No script, pixel image or preconnect is added before permission. There is no
noscript tracking fallback. Rejection requires no communication with Meta.

The official asynchronous Pixel bootstrap is initialized once, with initial
`consent/revoke`, `autoConfig=false` before `init`, no advanced matching payload,
and automatic history tracking disabled. After load, explicit consent grants
tracking. Withdrawal and excluded routes revoke it immediately. A loaded SDK
remains in memory but receives no application events while revoked. Previously
sent data cannot be recalled by withdrawing permission.

Only allowlisted route and parameter constants are transmitted. Never pass form
values, names, phone numbers, dates, notes, booking references/IDs or authentication
data. Meta itself receives IP/browser/device, page URL/referrer and cookie data
as explained in the notice. Any query string, unknown fragment (except `#location`
and `#main-content`), unknown route, student route or admin/auth route is excluded.
Referrers containing queries/fragments or same-origin restricted paths disable
tracking for that document. `/schools` is an alias of `/school` for deduplication.
Hash-only navigation and rerenders do not generate page visits; returning after
another page or excluded route does. Consent acceptance measures the current page,
without replaying pre-consent activity.

Pending explicit interactions during script loading are capped at 20 and cleared
on withdrawal or navigation away. A blocked script never prevents navigation,
contact actions, form validation or successful booking receipts. No retry loop
is used. Duplicate inquiry response IDs are remembered only in memory, never sent.

## Events and exact triggers

| Event | Meta command | Trigger / parameters |
| --- | --- | --- |
| PageView | track | Initial consented visit and subsequent distinct eligible pathname |
| ViewContent | track | Each PageView; `content_name`, `content_category` from static route map |
| ViewMenu | trackCustom | `/menu` visit; Cafe menu / menu |
| ViewBowling | trackCustom | `/bowling` visit; Bowling / bowling |
| ViewBoardGames | trackCustom | `/boardgames` visit; Board games / board_games |
| Contact | track | Existing telephone or WhatsApp link activation, including middle click; `contact_method=telephone|whatsapp`, `branch=zayouna` |
| FindLocation | trackCustom | Existing external branch map/directions link activation; `branch=zayouna` |
| Lead | track | Valid successful `/school-bookings` response while still on `/school/book`; School inquiry / school_trips, `branch=zayouna` |

Other content names/categories: The Mind / venue, School trips / school_trips,
School program / school_trips, School inquiry / school_trips.
FindLocation is custom (not a Meta standard event). Internal location anchors only
scroll to the location section, so they do not count as opening directions.
Instagram follow links are not treated as inquiries or contact conversions.

**Skipped:** Schedule. A school submission is a pending inquiry, not a confirmed
reservation. Confirmation exists only in staff/admin, which must never track.
There is no public confirmation flow, separate contact submission endpoint or
online bowling reservation. Unrouted local teacher feedback is not a Lead.
Student pages and printable permission slips are deliberately excluded.

## Extending

Use `initializePixel`, `trackPageView`, `trackEvent`, `trackCustomEvent`, and
`setMarketingConsent` in `src/services/analytics.ts`. Router subscriptions in
`App.tsx` own all automatic page/content events. `PageShell` delegates genuine
contact/map links once; do not add a second handler to nested icons or buttons.
Booking tracking runs only after the existing API response validation.

For a future feature, inspect its real success condition, add static event and
parameter allowlist values and tests, then invoke the service after that condition.
New public routes need an explicit safe route-map entry. Do not add tracking to
authentication, admin, student or sensitive routes. Do not loosen parameter
validation to accept arbitrary text. Failures must never affect the feature.

## Verification

Run `node --test tests/*.test.mjs`, `npm run lint`, `npm run build`.
Implementation verification: 16 frontend tests passed, lint passed, and the
production build passed (output redirected to a temporary directory to preserve
the checkout's existing `dist/` changes). Laravel: 45 tests / 1,632 assertions
passed with PHP 8.4.28. The default shell PHP 8.2 is too old; existing cached
Laravel config/routes must be bypassed for the PHPUnit in-memory database:

```powershell
$env:APP_CONFIG_CACHE = "$PWD/storage/framework/testing-config-uncached.php"
$env:APP_ROUTES_CACHE = "$PWD/storage/framework/testing-routes-uncached.php"
& 'E:/laragon/bin/php/php-8.4.28-Win32-vs17-x64/php.exe' artisan test
```

Run the frontend proxy test with local loopback access enabled. Live Pixel Helper,
Events Manager delivery and interactive visual checks remain manual; automated
verification does not send any real Meta events.

Analytics tests use an isolated production-like browser/SDK stub: no real Meta
requests or conversions are sent. They cover initialization, route/alias dedup,
consent choices/withdrawal, restrictions, standard/custom dispatch, parameter
filtering, success/invalid/network-error bookings, and blockers/storage failures.

After manual production deployment:

1. In Meta Events Manager for Pixel **1733964941667497**, turn off automatic
   advanced matching and “Track events automatically without code”; audit/remove
   Event Setup Tool rules and duplicate tags. Confirm this is the intended Pixel.
2. Open a clean browser profile on the production domain with Meta Pixel Helper.
   Before consent, verify no `fbevents.js` or `facebook.com/tr` requests. Decline
   and reload: still none. Accept via settings: one init/PageView/ViewContent.
3. Visit menu, bowling and board games: one PageView and matching custom event per
   visit. Hash jumps must not add events. Verify actual WhatsApp/phone/map links,
   including nested icons; existing navigation must work.
4. Check Meta Events Manager Test Events for the corresponding browser events and
   safe parameters. Inspect network payloads too; do not include real customer
   data in test submissions. Only an intentionally created successful inquiry
   should emit Lead. Invalid/offline submissions must not; none emit Schedule.
5. Withdraw consent: observe `consent/revoke` via SDK debugging and no subsequent
   events, including reload and other tabs. Admin/student/query-bearing routes
   must not emit events even with stored permission. Re-enable on a safe route.
6. Block `connect.facebook.net` and `facebook.com/tr` in DevTools, then check menu,
   navigation, contact links and booking error/success behavior at mobile/desktop
   sizes. The consent dialog supports keyboard, focus trapping and both languages.

Reference: [Meta consent API](https://developers.facebook.com/documentation/meta-pixel/implementation/gdpr)
and [Meta's official Pixel template](https://github.com/meta/GoogleTagManager-WebTemplate-For-FacebookPixel).
