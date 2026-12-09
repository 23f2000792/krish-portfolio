# Krish Gupta — Personal Studio

A fresh React + Vite portfolio repository. This is a new visual direction rather than a recreation of the supplied reference site.

## Design direction

**Systems Studio** — an editorial portfolio built around the idea of turning complex problems into clear, useful systems.

- Warm limestone canvas, dark ink panels, signal orange, and restrained blue/sage accents.
- Large, carefully typeset identity statement and a clean full-colour portrait treatment.
- A work index organised into five named disciplines. Each discipline opens as its own page (`/work/<collection>/`).
- Selected project case cards with dedicated detail modals, actual media, project descriptions, stack, metrics and source/live links.
- Concise skills grouped by engineering, data/ML and areas of work.
- Career timeline, education, credential archive, writing/books, and a simple three-field contact form.
- Responsive layout, reduced-motion support, and a shared reveal/transition language.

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

## Contact delivery

The Vercel serverless endpoint is in `api/contact.ts`. Configure the variables in `.env.example` in Vercel:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Without these values, the form intentionally returns a service-unavailable message and the page offers the direct email link.

## Deployment

The project is configured for Vercel. The `vercel.json` rewrite enables direct visits and refreshes on the five work collection routes. `public/` contains only the portrait, résumé, article, project previews, credential images, Open Graph image and site metadata used by the portfolio.

## Content source

The data in `src/data.ts`, `src/credentials.ts` and `src/books.ts` was carried forward from the prior portfolio source. The portrait and certificate/project media were preserved as supplied. The contact form was simplified to name, email and message.

## Git repository

This folder is initialised as a Git repository on the `main` branch. To publish it to a new empty GitHub repository, add that repository as `origin` and push:

```bash
git remote add origin https://github.com/<your-account>/<new-repository>.git
git push -u origin main
```
