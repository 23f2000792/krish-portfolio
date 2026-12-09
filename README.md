# Krish Gupta | Personal Portfolio

A React and Vite portfolio for selected software projects, data work, academic background, student leadership, writing and experience.

## Project structure

- `src/App.tsx` contains the interactive portfolio and collection-page experience.
- `src/workStreams.ts` defines the five project collections used by the site and the SEO pre-render step.
- `src/data.ts`, `src/credentials.ts` and `src/books.ts` contain the portfolio content.
- `src/media.ts` maps project and certificate images to their public files.
- `src/style.css` contains the site styles.
- `scripts/prerender-work-pages.mjs` creates crawlable homepage and collection-page HTML during production builds.
- `api/contact.ts` handles the contact form through Resend.
- `public/` contains the portrait, résumé, research PDF, project previews, certificate images, favicon, social sharing image, web manifest, robots file and sitemap.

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

The production build runs TypeScript checks, builds the Vite application, and pre-renders the homepage and five collection pages. The generated pages are written to:

- `/`
- `/work/products/`
- `/work/intelligence/`
- `/work/data/`
- `/work/operations/`
- `/work/experiments/`

Each collection page has its own page title, meta description, canonical URL, Open Graph details, structured data, heading and project summaries in the initial HTML. The React application takes over after it loads.

## Content and media audit

All 17 project image mappings and all 33 certificate image mappings are connected to portfolio records. The résumé, portrait, Open Graph image, research PDF, favicon and web manifest are referenced by the site. The former duplicate skills list and unused writing/education metadata have been removed.

## SEO setup

The site uses `https://www.krishgupta.in/` as its canonical origin.

Implemented in the repository:

- Descriptive homepage title and meta description.
- Page-specific titles, descriptions, canonical URLs and Open Graph metadata for the five project collections.
- Open Graph and Twitter large-image metadata with a 1200 × 630 social preview.
- Person, ProfilePage, WebSite, CollectionPage and BreadcrumbList structured data.
- Crawlable `<a href>` links to each project collection.
- Pre-rendered HTML for the homepage and collection pages so important content is present before client-side JavaScript runs.
- `robots.txt` and an XML sitemap listing the homepage, five collections and research PDF.
- Descriptive image alt text, a web manifest and a consistent canonical domain.
- Security headers and sensible caching rules in `vercel.json`.

### Before launch

1. In Vercel, set the project build command to `npm run build` and output directory to `dist` (the repository config already declares the output directory).
2. Add `www.krishgupta.in` to the Vercel project and set it as the primary domain. Add `krishgupta.in` as an alias and configure it to redirect to the `www` version. Confirm HTTPS is active.
3. Add the production environment variables from `.env.example` in Vercel. Verify the sending domain in Resend, then test the contact form from the deployed website.
4. Add a Domain property for `krishgupta.in` in Google Search Console and complete DNS verification. Submit `https://www.krishgupta.in/sitemap.xml`.
5. Use URL Inspection to test the homepage and each `/work/` collection, then request indexing after the production deployment is live.
6. Add the site to Bing Webmaster Tools and submit the same sitemap.
7. Test the social preview by sharing the homepage and at least one collection URL. The social image is `public/og-image.jpg`.
8. Test the résumé download, research PDF, all project links, mobile navigation and contact form on the production domain.

Search engines decide when and whether to index or show pages. Correct metadata and a sitemap make the site easier to understand and crawl, but do not guarantee rankings or immediate indexing.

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
