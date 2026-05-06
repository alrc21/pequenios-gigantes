# Pequeños Gigantes

> Escuela Infantil Bilingüe · Valencia
> *We play, we learn, we grow.*

Production-ready landing page for Pequeños Gigantes — a private bilingual kindergarten in Valencia (Quatre Carreres) for children 0–6 years old.

Built by [Alia Studio](https://aliastudio.es).

---

## Stack

- **Framework** — Next.js 16 (App Router) + React 19
- **Styling** — Tailwind CSS v4 with custom design tokens
- **Type** — TypeScript (strict)
- **Motion** — `motion` (Framer Motion successor)
- **Fonts** — Fraunces (display, variable) + Inter Tight (body), via `next/font`
- **Images** — Sharp pipeline → WebP responsive set (640/1024/1600/2400)
- **Hosting** — optimized for Vercel; static-friendly

## Design system

- Editorial, calm, premium — inspired by Aesop · Hermès · Apple
- Warm cream canvas + sage green + soft pastel accents (peach, butter, mint, blush, sky, lavender)
- Hand-crafted SVG iconography (no icon libraries)
- Math-driven spacing, generous whitespace, mobile-first responsive (375px → 1600px)

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
```

## Image pipeline

Re-generate the responsive WebP set whenever the source images in `public/images/*.jpg` change:

```bash
npm run optimize:images
```

The script outputs `public/images/optimized/{name}-{640|1024|1600|2400}.webp`. The `<Picture />` component automatically wires `srcset` + `sizes`.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
vercel
```

The repo is pre-configured — just link it. No environment variables required.

## Content

All page copy lives in [`src/lib/content.ts`](src/lib/content.ts) as a single source of truth. Edit there to change anything; sections will reflect the change automatically.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx       # Fonts + metadata
│  ├─ page.tsx         # Landing composition
│  └─ globals.css      # Tailwind v4 + design tokens
├─ components/
│  ├─ Nav.tsx          # Sticky nav with mobile drawer
│  ├─ Footer.tsx
│  ├─ Logo.tsx
│  ├─ Reveal.tsx       # Motion fade+slide-up wrapper
│  ├─ Picture.tsx      # Responsive image (srcset)
│  └─ sections/        # 7 page sections
└─ lib/
   ├─ content.ts       # All copy
   └─ images.ts        # srcset helpers
```
