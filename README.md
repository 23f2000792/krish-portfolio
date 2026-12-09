# Krish Gupta | Personal Portfolio

A React and Vite portfolio for software projects, data work, academic background, student leadership, writing and experience.

## Project structure

- `src/App.tsx` contains the portfolio, complete project grid, category filters, search and detail modals.
- `src/data.ts`, `src/credentials.ts` and `src/books.ts` contain the portfolio content.
- `src/media.ts` maps project and certificate images to their public files.
- `src/style.css` contains the site styles.
- `scripts/prerender-portfolio.mjs` creates crawlable homepage HTML with all 17 projects represented before client-side JavaScript runs.
- `api/contact.ts` handles the contact form through Resend.
- `public/` contains the portrait, résumé, research PDF, project previews, certificate images, favicon, social sharing image, web manifest, robots file and sitemap.

## Projects

Every project is listed exactly once in the main project grid. Visitors can filter by its primary area or search project titles, summaries and technologies:

- Web & products
- Data & research
- AI & tools
- Sports & operations
- Games & experiments

The category assignment is one-to-one, so counts reconcile to the full portfolio and projects do not appear in multiple collection pages. KrishiSetu and YaatraSetu are classified under Web & products; Deckify is under AI & tools; the market/data analysis work is under Data & research.

## Run locally

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build runs TypeScript checks, builds the Vite application and pre-renders the homepage. Legacy `/work/*` collection URLs redirect to the Projects section rather than presenting overlapping, inconsistent project subsets.

## Content and media audit

All 17 project records and their image mappings are represented in the main grid. All 33 certificate image mappings are connected to portfolio records. The résumé, portrait, Open Graph image, research PDF, favicon and web manifest are referenced by the site.

## SEO setup

The site uses `https://www.krishgupta.in/` as its canonical origin.

Implemented:

- Descriptive homepage title and meta description.
- Open Graph and Twitter large-image metadata with a 1200 × 630 social preview.
- Person and ProfilePage structured data.
- Pre-rendered homepage HTML containing all 17 project summaries and links.
- `robots.txt` and an XML sitemap listing the homepage and research PDF.
- Descriptive image alt text, a web manifest and consistent canonical domain.
- Security headers and sensible caching rules in `vercel.json`.

### Before launch

1. In Vercel, set the project build command to `npm run build` and output directory to `dist`.
2. Add `www.krishgupta.in` to the Vercel project and set it as the primary domain. Add `krishgupta.in` as an alias and configure it to redirect to the `www` version. Confirm HTTPS is active.
3. Add the production environment variables from `.env.example` in Vercel. Verify the sending domain in Resend, then test the contact form.
4. Add a Domain property for `krishgupta.in` in Google Search Console and complete DNS verification. Submit `https://www.krishgupta.in/sitemap.xml`.
5. Inspect the homepage and request indexing after production deployment.
6. Add the site to Bing Webmaster Tools and submit the same sitemap.
7. Test the résumé download, research PDF, project links, mobile navigation and contact form on the production domain.

Search engines decide when and whether to index or show pages. Correct metadata and a sitemap aid discovery but do not guarantee rankings or immediate indexing.

## Contact delivery

The contact endpoint is `api/contact.ts`. Configure these variables in the Vercel Production environment:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Without these values, the form returns a clear service-unavailable message and the page offers the direct email link.

## Git repository

The folder is a Git repository on the `main` branch. To publish it to a new GitHub repository:

```bash
git remote add origin https://github.com/<your-account>/<repository-name>.git
git push -u origin main
```
