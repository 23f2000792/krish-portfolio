# Krish Gupta — Portfolio

Standalone Vite + React + TypeScript version of the portfolio source export.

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

Import or connect this repository in Vercel with:
- Framework preset: Vite
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

`vercel.json` is included with the same build/output settings and an SPA rewrite.

## Platform-specific integrations

- Resume download now uses a browser-native download from the embedded resume data URI.
- The contact form now prepares a message in the visitor's default email application using `mailto:`. The visitor must press Send in that application. For a fully in-site submission flow, connect a server-side email provider (never put provider secrets in frontend code).

All original portfolio components, content data, and embedded brand media from the supplied source export are retained.
