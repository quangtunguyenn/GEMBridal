# GEM Bridal – landing page

Next.js 16 (App Router) + Tailwind CSS v4 + GSAP/ScrollTrigger + Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy on Vercel
Import the repo; the framework preset (Next.js) is detected automatically. No environment variables are required.
Optional: `NEXT_PUBLIC_SITE_URL` (canonical URL used for metadata / Open Graph), e.g. `https://gembridal.vn`.

## Content to confirm before going live
- `src/data/site.ts` – address, phone, Zalo / Messenger / Facebook links.
- `src/app/api/booking/route.ts` – the booking form currently only logs the request; connect it to email, Google Sheets or Zalo OA.
- Collection names and copy in `src/data/*` were written for the demo.

## Images
The site only serves optimized WebP files in `public/images`, `public/brides`, `public/brand`.
They are generated from the raw client files (kept outside the repo) with:

```bash
node scripts/optimize-images.mjs   # ../photos, ../logo.png  -> public/images, public/brand, src/data/blur.json
node scripts/optimize-brides.mjs   # public/fbs, public/tham-khao.jpg -> public/brides, public/images/showroom.webp
```
