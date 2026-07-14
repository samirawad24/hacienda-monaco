# Hacienda Mónaco

Cinematic 3D website for Hacienda Mónaco — a centenary coffee-country hacienda 10 km from Pereira, Colombia (alojamiento, pasadía, avistamiento de aves, eventos, Museo del Café).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**, static export (`output: "export"`)
- **Tailwind CSS v4** (design tokens in `app/globals.css`)
- **Three.js** + **@react-three/fiber** + **drei** — the 3D farm world
- **Framer Motion** — DOM section reveals, overlays, lightbox
- **Lenis** — smooth scroll

## The experience

The hero is a scroll-driven 3D flythrough of the farm: procedural rolling terrain, instanced trees / guadua / coffee rows, a stylized hacienda house, shimmering ponds (custom shaders), a gradient sunset sky, drifting clouds and circling birds. Along a Catmull-Rom camera path sit four **photo exhibits** — clusters of gold-framed real farm photos with pulsing hotspot labels that open detail panels.

Three modes (HUD, bottom center):
- **Scroll** — scroll position drives the camera (default).
- **Tour guiado** — automatic drone-style flythrough with captions that follow the camera.
- **Explorar libre** — wheel / arrow keys to roam the path freely.

Below the hero: story `About`, `Experiences`, `Lodging`, a filterable masonry `Gallery` with lightbox, `Testimonials`, `Contact` (WhatsApp / booking / maps), and `Footer`.

### Performance & fallbacks

`lib/hooks.ts` detects device tier. No-WebGL / reduced-motion / low-power devices get `StaticHero` (a layered parallax photo hero) instead of the live scene; mobile gets a lighter scene (fewer trees, lower DPR, no birds). Photos lazy-load; the 3D bundle is `dynamic(..., { ssr: false })`.

## Content

All copy, photo manifest, links and nav live in `content/site.ts` — structured for easy multilingual extension (wrap in a locale map) and for swapping in booking/360/drone media later. Farm photos are in `public/images/{hero,alojamiento,eventos,pasadia}` (sourced from the current hdamonaco.com site).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> ./out
```

Deploy the `out/` folder to any static host (Netlify, GitHub Pages, Vercel).

## Extending later

- **Multilingual:** turn `content/site.ts` exports into `{ es: {...}, en: {...} }` and thread a locale prop.
- **Booking:** `links.booking` currently points at the Google Form; swap for an embedded widget in `Contact`.
- **360 / drone media:** add entries to `chapters[].photos` or drop a `<video>` / pano sphere into `components/scene/`.
- **WhatsApp:** number lives in `links.whatsapp`.
