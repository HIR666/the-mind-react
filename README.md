# The Mind - Venue & School Bowling Morning

Arabic-first, responsive website for **The Mind** venue, including a complete school bowling trip flow and a playful student area.

## Stack

- React 18 + TypeScript + Vite
- MUI v6 with Emotion
- Full RTL via `stylis-plugin-rtl`
- React Router v6
- Optional Laravel API integration

## Run locally

```bash
npm install
npm run dev
```

The Vite app runs at `http://localhost:5173`. During development, `/api` requests proxy to `http://localhost:8000` by default.

## Configuration

All editable venue data lives in [`src/config.ts`](src/config.ts):

- venue name and address
- WhatsApp number
- school package price and group sizes
- default trip date
- map URL

Copy `.env.example` to `.env.local` to change the Laravel URL or enable booking persistence:

```env
VITE_LARAVEL_URL=http://localhost:8000
VITE_USE_BOOKING_API=false
```

When enabled, the booking form sends `POST /api/school-bookings` before opening the prepared WhatsApp message. With it disabled, the static site still provides the complete WhatsApp booking flow.

Editable Arabic copy is in:

- `src/content/general.ts`
- `src/content/school.ts`
- `src/content/student.ts`

Design tokens are centralized under `src/theme/`. Components do not contain literal color values.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | General venue landing page |
| `/school` | School program overview |
| `/school/program` | Detailed morning timeline |
| `/school/book` | Validated booking + WhatsApp flow |
| `/school/feedback` | Local teacher feedback card |
| `/student` | Student landing + countdown |
| `/student/day` | Student day timeline |
| `/student/permission` | Printable A4 permission slip |

Use `/student?date=2027-03-01` to override the countdown date.

## Build and deploy

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory. SPA fallbacks are included for both Netlify (`public/_redirects`) and Vercel (`vercel.json`).

## Print

The parent permission slip and teacher feedback card have dedicated A4 print rules. Open the relevant route and use the on-page print button.

## Laravel endpoint shape (optional)

If booking persistence is enabled, accept JSON at `POST /api/school-bookings` with:

```json
{
  "schoolName": "...",
  "contactPerson": "...",
  "phone": "...",
  "date": "YYYY-MM-DD",
  "students": 30,
  "grade": "...",
  "notes": "..."
}
```
