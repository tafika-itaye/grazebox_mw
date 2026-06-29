# Graze Box Malawi

Commercial website + ordering portal for Graze Box Malawi (@grazebox_mw).
Next.js 14 (App Router) + Tailwind. Mobile-first, photo-forward.

Contact / WhatsApp: **+265 999 522 786**

## What's on the site

- Homepage: hero, grazing-box catalog, catering, celebrations (cakes, sweet
  boxes, dessert tables), gallery, about
- Build-a-box order flow with add-ons and a live total
- WhatsApp + email ordering (pre-filled messages — works with no backend)
- Staff order dashboard at `/dashboard` with an evening-digest preview

## Local development

```bash
cp .env.example .env
npm install
npm run dev        # http://localhost:3000
```

## Deployment — GitHub Pages (static)

This repo is configured to deploy automatically to GitHub Pages via
`.github/workflows/deploy.yml`. GitHub Pages serves **static files only**, so
the site is built with Next's static export (`output: "export"` in
`next.config.mjs`, served under the `/grazebox_mw` base path).

First-time setup:

1. Push to the `main` branch (see commands below).
2. On GitHub: **Settings → Pages → Build and deployment → Source → GitHub
   Actions**.
3. The workflow builds and publishes. Your site:
   `https://tafika-itaye.github.io/grazebox_mw/`

Every later push to `main` redeploys automatically.

### Push for the first time

Run these in the project folder on your computer (where the files live):

```bash
git init
git add .
git commit -m "Graze Box Malawi website"
git branch -M main
git remote add origin https://github.com/tafika-itaye/grazebox_mw.git
git push -u origin main
```

## Server features (not on Pages)

Order storage, the PayChangu / mobile-money payment webhook (auto-confirming
payments), and the digest API endpoint need a Node server, which GitHub Pages
can't run. Their code is preserved in `server-only/` with instructions to
re-enable on a Node host (Vercel/Render). Until then, ordering runs through
WhatsApp/email, which work fully on the static site.

## Where to plug in real data

- `src/data/boxes.ts` — products, prices (MWK), add-ons
- `src/media/` — photos (swap freely; referenced in `src/media/images.ts`)
- `src/lib/orders.ts` — replace the in-memory store with a real DB before
  taking live online payments
