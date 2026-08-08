# QUICK Energy Spray — Storefront

DTC e-commerce site for QUICK Energy Spray (Cool Mint), built with Next.js 15,
React 19, and Tailwind CSS v4.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page: hero with the bottle-cap fade header, dose guide, ingredients, supplement facts, reviews, buy box, FAQ |
| `/product` | Product detail page with gallery and bundle picker |
| `/checkout` | Shopify-style demo checkout (no real payments are processed) |
| `/checkout/confirmation` | Order confirmation |
| `/policies` | Refund / shipping / privacy / terms |

The cart lives in a slide-out drawer and persists via `localStorage`. The
checkout accepts the demo discount code `QUICK10` (10% off).

## Develop

```bash
npm install
npm run dev
```

## Deploy to Vercel

The repo is a standard Next.js app — import it in Vercel and every default
works:

1. Push this branch to GitHub.
2. In Vercel: **Add New → Project**, pick the `quickenergy` repo.
3. Framework preset: **Next.js** (auto-detected). No env vars needed.
4. Deploy.

## Content data

- `lib/product.ts` — product, bundle pricing, gallery images
- `lib/nutrition.ts` — supplement facts panel, ingredients, dose guide, FAQ

Brand imagery in `public/images/` was AI-generated (Higgsfield / Seedream +
FLUX.2) to match the physical bottle design.
