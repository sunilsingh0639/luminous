# Luminous Power Solutions Website

A premium, fully animated React website for a Luminous inverter, battery and solar sales & service business.

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4 (via @tailwindcss/vite)
- Framer Motion (animations)
- GSAP + ScrollTrigger (scroll animations, counters)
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

All business details are in one file: `src/config/business.js`

Update the following before going live:

```js
export const BUSINESS = {
  name: 'Your Business Name',
  phone: '+91-XXXXXXXXXX',
  whatsapp: '91XXXXXXXXXX',   // No + or spaces
  email: 'your@email.com',
  address: 'Your full address',
  mapUrl: 'https://maps.google.com/?q=...',
  mapEmbed: 'https://www.google.com/maps/embed?pb=...',
  // ...
};
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About Us |
| `/products` | All Products |
| `/products/inverters` | Inverters |
| `/products/batteries` | Batteries |
| `/products/solar-inverters` | Solar Inverters |
| `/products/solar-batteries` | Solar Batteries |
| `/products/combos` | Combos |
| `/products/solar-panels` | Solar Panels |
| `/products/:type/:id` | Product Detail |
| `/services` | Services + Booking |
| `/gallery` | Gallery |
| `/contact` | Contact |

## Features

- Animated preloader
- Sticky header with scroll effect
- Mobile hamburger menu
- Hero with floating product images + particles
- Product category cards
- Featured products grid
- Combo packages section
- Services section + WhatsApp booking form
- Why Choose Us with animated counters
- Gallery with lightbox
- Contact page with map + WhatsApp form
- Floating Call + WhatsApp buttons
- SEO meta tags, robots.txt, sitemap.xml
- Fully mobile responsive (320px–1920px)
- Reduced motion accessibility support

## SEO Setup

1. Update `public/sitemap.xml` with your actual domain
2. Update `public/robots.txt` with your sitemap URL
3. Update structured data in `index.html`

## Deployment

Works on Vercel, Netlify, or any static host:

```bash
npm run build
# Deploy the dist/ folder
```

For Vercel/Netlify SPA routing, add a redirect rule:
- All routes → `/index.html`
