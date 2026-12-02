# Krish Gupta — Portfolio

Responsive standalone Vite + React + TypeScript portfolio, prepared from the supplied source export.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deploy to Vercel

- Framework preset: Vite
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

`vercel.json` includes the Vite build/output configuration and an SPA rewrite.

## Included refinements

- Responsive layout rules for desktop, tablet, and mobile breakpoints.
- Consistent page gutters, section spacing, overflow handling, and typography scaling.
- Mobile-friendly horizontal navigation and touch-device cursor behavior.
- Reduced-motion support and visible keyboard focus states.
- Preserves the original portfolio content, components, and embedded media.
- Resume download uses a browser-native download.
- Contact form prepares a message in the visitor's email app via `mailto:`; the visitor must send it there.

## Notes

The responsive work is implemented in `src/responsive.css` and imported by `src/main.tsx`.
The supplied source was adapted away from AWS Quick-specific runtime APIs. A full local production build should be run before pushing to the production repository.
