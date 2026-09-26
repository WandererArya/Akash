# AxonVortex website

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · React Three Fiber · GSAP + ScrollTrigger · Lenis

## Run

```bash
npm install
cp .env.example .env.local   # fill in values (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and Open Graph |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact / audit form email notifications (Resend). The from-address domain must be verified in Resend. Without these the form returns 503. |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Loaded **only** after the visitor opts in via the cookie banner |

## Where things live

- `src/app/globals.css`: design tokens (brand palette, type scale, radius, motion) in `@theme`.
- `src/content/*`: all page copy, transcribed verbatim from the content documents. Edit copy here, not in components.
- `src/content/legal/*.md`: Privacy Policy and Terms, rendered with unfilled `[bracketed]` fields highlighted. Both pages are `noindex` until those fields are completed.
- `src/components/three/*`: the 3D core. It is dynamically imported on desktop only and shows a poster image (`public/images/core-*.webp`) until ready, and permanently on mobile, reduced motion or no WebGL.
- `src/components/sections/*`: the scroll/motion sections (conveyor rail, pinned track, assembling stations, parallax, growth loop, and so on).

## Motion and accessibility rules

- `prefers-reduced-motion`: no Lenis, pinning, parallax, scrubbing or WebGL. Content renders in its final state.
- Under 768px: no WebGL (poster only), no pinned sections, no text splitting. Hover-only details are always visible on touch.
- Every hover state has a matching `:focus-visible` / `:focus-within` state.

## Images

`scripts/fetch-images.mjs` downloads the generated brand imagery and writes optimised WebP files into `public/images/`. It needs network access to the image CDN. Until it has been run, `public/images/` holds on-palette gradient stand-ins.

Re-capture the 3D posters after changing the scene. With `npm run dev` running, open `/dev/core?settle=0` (active) or `/dev/core?settle=1` (at rest) and screenshot the canvas on a transparent background. The route is disabled in production.

## Open placeholders (copy not supplied)

These are marked in the UI with a dashed amber outline:

- logo (plain company name until the approved SVGs are supplied)
- cookie banner text
- contact form success, sending and error messages
- Insights article listings
- lead-magnet availability notes
- 404 page copy
