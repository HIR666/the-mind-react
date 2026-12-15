# THE MIND — one place, three atmospheres

An editorial printed-paper system for the café, tabletop games and bowling. Cream stock, forest ink, fine grain, captioned venue photos and restrained line drawings are a design interpretation. The local cup/brain logo and venue photography are reused. Instagram was inaccessible during implementation; this is not a claim to reproduce an official brand guide.

## Foundations

- `src/theme/moods.ts` owns semantic canvas, surface, elevated, ink, muted, border, borderStrong, accent, secondary, onAccent, shadow, glow and texture roles.
- `createMindTheme` in `src/theme/theme.ts` builds all three MUI themes from one set of component overrides. `theme.mind` exposes the roles to typed consumers. `--mind-*` CSS variables support existing panels and scoped sections.
- Café: warm stock and forest ink. Board games: parchment, olive ink and rust annotations. Bowling: deep ink stock, violet and cyan accents; glow is selective.
- Typography uses existing locally bundled Almarai for reading and Baloo Bhaijaan 2 for headings. Heading hierarchy, card anatomy, 8px spacing rhythm, MUI breakpoints and container widths are shared.
- Card silhouettes have a restrained asymmetric corner, 1.5px outline, 24px padding and a small offset shadow. Controls use the same compact corners. Decorative separators use a lighter border; essential input outlines use borderStrong.
- Motion lasts 180ms with a small vertical lift; global reduced-motion rules disable animation and smooth scrolling. Focus is always visible. Print sheets remove texture, shadows and navigation.

## Composition and components

Use `MindSection` for the shared section spacing/container, `MindCard` for printed cards, `MindLabel` for small editorial captions, and `CollectionArt` for self-contained line illustrations. Existing PageHero, SectionHeader, NightCard and InfoCard now follow the same vocabulary. NightCard and InfoCard reuse MindCard. Use MUI Button/Chip/Input variants and CTAButton; do not invent another set of controls. ContentIcon converts legacy decorative emoji into MUI line icons.

Keep title, description and metadata in that order. Cards with static information are articles, not keyboard stops or pretend links. Use authentic photography with descriptive alt text; illustrations are decorative. Keep English names in isolated LTR spans within Arabic content. Do not rotate every card or add arbitrary background doodles.

## Mood selection

PageShell chooses the prebuilt theme synchronously from the route: `/` and `/school/*` use café; `/boardgames` and `/student/*` use board games; `/bowling` uses bowling. Admin uses the same bowling theme with its existing language/direction override. Navigation keeps identical structure in all moods. MoodScope applies a theme and scoped variables to a section without changing the document theme; home and school/student photo sections use it. Compatibility nightTheme exports are aliases of the factory themes.

## Catalogue and content

`/boardgames` reads `src/content/boardgames.ts`: stable id, name, Arabic aliases, category, players, approximate minutes, difficulty, description, illustration kind and explicit `demonstration: true`. Search and category are combined by filterGames. The page labels the entire catalogue as a demonstration, with no availability or pricing. Replace through a verified inventory adapter later; never infer stock from these entries.

Keep venue contacts, menus, maps and school prices in existing configuration/content modules. Booking/authentication services and routes remain intact. PageShell updates route titles, descriptions and browser theme color; this SPA does not add server-rendered metadata.

## Extending the system

Add semantic roles to every mood together, with AA contrast checks. Change atmosphere through tokens, not typography or geometry. Reuse shared components for new sections. Avoid raw page colors, expensive filters, decorative gradients and fabricated operational claims. New assets need verified provenance; the supplied venue photographs' original provenance has not been independently verified.

Run `npm run lint`, `npm run build` (includes TypeScript), and `node --test tests/design-system.test.mjs`. Review desktop/mobile routes and RTL after visual changes. Automated contrast tests cover semantic text and essential outlines; they do not substitute for a full accessibility audit.

## Implementation verification

- Production build including TypeScript: passed. ESLint: passed. Three Node tests: passed.
- Browser reviewed at desktop and mobile widths: home, board games, bowling, school overview/program/booking, student overview/day/permission and missing-page fallback. No horizontal overflow on these routes.
- Live search verified with UNO and شطرنج; strategy filter returned two games; combined UNO/strategy produced the empty state; reset restored all entries. Mobile drawer navigation and Escape dismissal worked. Empty booking submission displayed the existing validation messages without sending a reservation.
- Admin session API was unavailable in the local preview. Its connection-error UI rendered; authenticated login/dashboard and real booking submission were not exercised. Admin styles inherit the shared theme, and API/authentication implementation is unchanged.
- No inventory API or verified game box artwork was supplied. Game cards deliberately use local SVG line artwork and explicit demonstration content. Instagram could not be inspected. The supplied logo and venue photographs remain the available brand references.
- Build output was verified and then restored to its pre-task tracked state; rebuild before deployment. No deployment was performed.

## Changed-file map

- Routing/metadata: `src/App.tsx`, `index.html`, `src/components/PageShell.tsx`.
- Foundations: `src/theme/moods.ts`, `theme.ts`, `nightTheme.ts`, `tokens.ts`.
- New shared vocabulary: `src/components/Mind.tsx`, `ContentIcon.tsx`.
- Consolidated shared UI: `InfoCard.tsx`, `Night.tsx`, `PageHero.tsx`, `SectionHeader.tsx`, `LogoMark.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `SocialLinks.tsx`, `nightStyles.ts` in `src/components`.
- Public pages: home, missing-page fallback, school overview/booking, student overview/permission; program/day pages receive the system through shared components. New `BoardGamesPage.tsx` and `BowlingPage.tsx`.
- Admin presentation: `AdminDashboardPage.tsx`, `AdminLayout.tsx`, `AdminLoginPage.tsx`, `BookingDetails.tsx` in `src/pages/admin`.
- Content and verification: `src/content/boardgames.ts`, `tests/design-system.test.mjs`, this document.
