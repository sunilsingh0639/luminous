# Manju Enterprises — Inverter, Battery & Solar Power Solutions

A premium, fully animated React website for Manju Enterprises, Jaipur — inverter, battery, UPS, solar and water purifier sales and service.

## Business Details

**Manju Enterprises**
C-98, Sanghi Upasana Tower, Subhash Marg, C-Scheme, Jaipur, Rajasthan – 302001
GSTIN: 08ADEPL3719L1ZB

Contacts:
- Shankar Lal: +91 9690308953
- Alternate: +91 7410886878
- Vinod Sharma: +91 9351387274

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4 (via @tailwindcss/vite)
- Framer Motion (animations)
- React Router DOM (routing)
- React Helmet Async (SEO)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Configuration

All business details are in: `src/config/business.js`
All product data is in: `src/config/business.js` under `PRODUCTS`

## Pages & Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About Us |
| `/products` | All Products |
| `/products/inverters` | Inverters |
| `/products/batteries` | Batteries |
| `/products/ups` | UPS Systems |
| `/products/solar-inverters` | Solar Inverters |
| `/products/solar-panels` | Solar Panels |
| `/products/combos` | Inverter Battery Combos |
| `/products/cvt` | CVT |
| `/products/water-purifiers` | RO & UV Water Purifiers |
| `/products/:category/:productSlug` | Product Detail |
| `/services` | Services + Booking |
| `/gallery` | Gallery |
| `/contact` | Contact |

## Product Images

Place product images in:
- `public/images/products/inverters/`
- `public/images/products/batteries/`
- `public/images/products/solar-inverters/`
- `public/images/products/solar-panels/`
- `public/images/products/combos/`
- `public/images/products/ups/`
- `public/images/products/cvt/`
- `public/images/products/water-purifiers/`

SVG placeholder images are included for all products. Replace with actual WebP product images.

## Deployment

```bash
npm run build
# Deploy the dist/ folder
```

For Vercel/Netlify SPA routing, redirect all routes to `/index.html`.
