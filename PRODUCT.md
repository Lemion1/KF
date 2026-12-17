<!-- impeccable:product-schema 1 -->
# Kaciow Florist — Product Context

## Platform
- **Target:** `web` — Static responsive single-page landing website (`React 19`, `TypeScript`, `Vite 6`, `Tailwind CSS v4`) deployed as static assets (`dist/`) to Cloudflare Pages or Vercel.
- **Locale:** Bahasa Indonesia (`id_ID`), mobile-first browsing and WhatsApp handoff.

## Users
Balanced dual primary audience across Pekanbaru and nationwide Indonesia:
1. **Corporate, government, and institutional buyers (*instansi*):** Office admins, secretaries, PR/marketing staff, and executives ordering formal *papan bunga* (Grand Opening, Pelantikan, Wedding, Duka Cita) who need legible typography, clean high-resolution institutional/company logos, reliable timing, and verifiable installation proof for internal reporting.
2. **Urgent personal and family buyers:** Individuals and families ordering for Wedding, Duka Cita, Wisuda, or Grand Opening—often last-minute, late at night/early morning, or from out of town—who need transparent starting prices, quick selection by occasion, and fast mobile ordering via WhatsApp without friction.

- **Service area:** Direct production and delivery in **Pekanbaru, Riau** (from the Jl. Paus, Marpoyan Damai workshop), plus **all cities across Indonesia** fulfilled through Kaciow Florist's official partner florist network under one WhatsApp contact.

## Purpose
Enable visitors to quickly evaluate Kaciow Florist's *papan bunga* options, gain confidence in quality and reliability, and initiate a structured WhatsApp order (`0821-7448-9385`) in minimal steps.

- **Core offerings (made-to-order):**
  - **Papan Bunga Suyok** — starting from `Rp 300.000` (bold *suyok* lettering, customizable colors and text).
  - **Papan Bunga Styrofoam** — starting from `Rp 500.000` (clean surface with ample layout space for formal text and institutional logos).
  - **Event categories:** Wedding, Grand Opening, Duka Cita, and Wisuda (including Pelantikan).
- **Differentiating mechanisms & trust pillars:**
  - **24/7 operating readiness:** Accepts urgent, weekend, and midnight/early-morning orders (especially critical for Duka Cita and next-morning events).
  - **2-stage photo proof:** Every order receives a photo of the finished board at the workshop prior to dispatch plus a photo once installed at the event venue.
  - **Custom logo & neat composition:** Supports high-resolution institutional/company logos (PNG, PDF, CDR, AI, JPG) with balanced floral fullness and tidy lettering.
  - **Single-door nationwide ordering:** Same WhatsApp concierge and 2-stage proof workflow for both Pekanbaru and out-of-city partner deliveries.

## Constraints & Operating Context
- **WhatsApp-first conversion only:** All calls to action and the order builder must funnel directly to WhatsApp (`0821-7448-9385` / `+6282174489385`). Do not introduce a shopping cart, online checkout, or payment gateway.
- **Pure static landing page architecture:** Permanently a static frontend site with no backend, authentication, or database. Treat the unused `@supabase/supabase-js` dependency in `package.json` and the empty `supabase/`, `src/components/admin/`, `src/lib/`, and `src/pages/` directories as legacy leftovers—do not build admin panels, CMS flows, or backend integrations around them.
- **Verified business facts (preserve accurately across copy & structured data):**
  - Brand: `Kaciow Florist`
  - Workshop address: `Jl. Paus, Tangkerang Tengah, Marpoyan Damai, Pekanbaru, Riau`
  - Google Maps: `https://maps.app.goo.gl/FyjGisYYqNgHgCSk9?g_st=ac` — **5.0 / 5.0 rating from 62 reviews**
  - Operating hours: Open 24 hours daily (`00:00–23:59`, Monday–Sunday)
  - Pricing framing: Always present as transparent starting prices (`Mulai Rp 300.000` / `Mulai Rp 500.000`); catalog imagery represents made-to-order sample references, not fixed in-stock inventory.
- **Honest pre-launch asset state (never fabricate):**
  - Only `/images/catalog/sample-suyok-pelantikan.jpg` is currently a real shop photo; remaining catalog/gallery photos are Unsplash placeholders awaiting local `.webp` assets in `public/images/catalog/` and `public/images/gallery/`.
  - `src/data/testimonials.ts` uses explicit placeholder slots (`isPlaceholder: true`) awaiting verbatim reviews copied from Google Maps—never invent fake quotes or reviewer names.
  - Final production domain (`canonical`, `og:url`, `robots.txt`, `sitemap.xml`), local `1200x630` `.jpg` OG image, and exact Google Maps pin embed URL in `src/data/siteConfig.ts` are still pending launch configuration.
- **Scope boundary:** This file captures durable product truth only. Visual direction, typography, color tokens, and layout systems belong in `DESIGN.md` or the codebase stylesheets.
