# Krish Gupta | Personal Portfolio

A React and Vite portfolio for selected projects, studies, writing and student leadership.

## Design direction

**Personal portfolio** built around selected projects, studies, writing and student leadership.

- Warm neutral backgrounds, dark feature panels, a clear orange accent and restrained blue and sage details.
- A clear introduction, considered typography and an unfiltered, full-colour portrait.
- A work index organised into five named disciplines. Each discipline opens as its own page (`/work/<collection>/`).
- Project cards with detail views, screenshots, descriptions, tools used and links to the source or live site.
- A focused skills section covering engineering, data and practical areas of work.
- Education within About, a separate Experience chapter after Projects, certificates, writing and a straightforward contact form.
- Responsive layouts, reduced-motion support and consistent transitions.

## Resume download

The existing PDF is stored at `public/Krish-Gupta-Resume.pdf` and is served at `/Krish-Gupta-Resume.pdf`. The homepage download link points to this file directly. The button uses the same DM Sans typography as the rest of the interface.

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

## Latest presentation updates

- The credentials area now opens with a featured IIT Ropar AI Major record, followed by a searchable archive with real certificate previews, category counts, and issuer/skills details in the record viewer.
- Featured project cards now give the lead case study more room, show technology tags individually, and use a clearer path into the project details. Project details include metrics, tools, live links, source links, and an admin portal link where one is available.
- Contact confirmation and notification emails now use the same warm paper, ink, coral and blue palette as the portfolio. The HTML is built with inline styles and presentation tables for broad email-client support.

Run `npm install` and `npm run build` before deploying.

## Hero, project layout and navigation refinement

- Tightened the vertical rhythm between the two lines of the hero name and reduced the gap before the introduction while retaining descender room for the `p` in Gupta.
- Rebuilt the homepage project grid around one wide lead case study and three balanced supporting cards. Tablet and mobile layouts have dedicated arrangements.
- The main navigation now includes direct links to Home, Projects, About, Skills, Approach, Experience, Credentials, Writing and Contact. The same destinations are available in the mobile menu.
- Project collection pages retain their dedicated `/work/<collection>/` paths; the navigation can return to the homepage and jump to any section.

## Homepage section order

The homepage and both desktop and mobile navigation follow this order:

1. Home
2. About (includes Education)
3. Skills
4. Projects (featured work followed by the five project collections)
5. Experience
6. Certificates
7. Writing
8. Contact

The Experience timeline is a separate section immediately after all project content. The hero links to the LinkedIn profile. The Resume link remains a separate navbar action and uses the site's display sans-serif typography. The project collections remain available at `/work/<collection>/`.


## Latest section and background refinement

- Education now sits inside About as a compact academic subsection. There is no separate Education page anchor.
- Experience has its own section immediately after featured projects and all five project collections.
- The page now alternates warm paper, dark charcoal and soft neutral section backgrounds for a clearer visual rhythm.
- Updated the section navigation to Home, About, Skills, Projects, Experience, Certificates, Writing and Contact, in that order.
- Tightened the hero's top spacing below the sticky navigation and kept the Resume button spelling without an accent.
