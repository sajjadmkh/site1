# سنگبری فروردین — Farvardin Stone

وب‌سایت شرکتی سنگبری فروردین (تولید و عرضه سنگ مرمریت آباده).

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (design tokens in `src/index.css`)
- Framer Motion for the hero/scroll animations
- React Router (`/` and `/products/:slug`)

## Development

```bash
docker compose -f docker-compose.base44.yml up -d
```

The dev server runs on <http://localhost:3000> straight from the source (hot reload).
Otherwise: `npm install && npm run dev`.

```bash
npm run build      # type-check + production build
npm run typecheck  # types only
```

## Content

- `src/data/site.ts` — brand copy, navigation, contact details, feature strip
- `src/data/products.ts` — product catalogue; add an entry to publish a new stone
  (the products section and `/products/:slug` pick it up automatically)
- `src/data/gallery.ts` — gallery items and categories
- `public/images/real/` — real factory, quarry and Abadeh marble photographs (WebP)
- `public/brand/` — official Farvardin logo: `logo.png` (full lockup) and
  `logo-mark.png` (header mark, favicon source). Do not recolour or redraw it.

## Before going live

- Replace the placeholder phone, WhatsApp number and email in `src/data/site.ts`.
- Point `site.mapEmbed` / `site.mapLink` at the exact factory pin.
- Connect the two forms (`src/components/InquiryForm.tsx`) to the mailbox, CRM or
  messaging endpoint that should receive inquiries — submissions are currently
  confirmed in the browser only.
