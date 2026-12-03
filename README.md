# Krish Gupta — Premium Responsive Portfolio

Standalone Vite + React + TypeScript portfolio.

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

## Vercel settings

- Framework preset: Vite
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Latest visual and responsive refinements

- Hero portrait now renders on mobile and tablet instead of being hidden below 860px.
- Mobile hero uses a centered portrait, refined crop, smaller accent frame, responsive headline, and two-column stats.
- Tablet hero places the portrait above the copy to avoid overlap.
- Desktop hero retains the large editorial portrait composition.
- Improved spacing, gutters, typography scaling, tap targets, and narrow-screen navigation.
- Preserved the existing Projects case-study showcase and Credentials visual archive.
- Added responsive image containment and reduced layout shift.

## Integrations

- Resume download uses a browser-native download.
- Contact form prepares an email in the visitor's email app using `mailto:`; the visitor must send it there.

Run `npm run build` locally before pushing to the production repository.
