# Krish Gupta - Premium Responsive Portfolio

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

## Contact form email automation (Resend)

The contact form sends server-side email through Resend:
- A notification email goes to the site owner with the visitor's details and message.
- The visitor receives a branded HTML acknowledgement, with a plain-text alternative.
- The success state appears only after the API reports successful delivery.

### Configure Vercel environment variables

In **Vercel → Project → Settings → Environment Variables**, add these for Production (and Preview if desired):

- `RESEND_API_KEY` ,  secret API key created in Resend.
- `CONTACT_TO_EMAIL` ,  inbox that receives portfolio enquiries.
- `CONTACT_FROM_EMAIL` ,  verified sender identity, e.g. `Krish Gupta <hello@krishgupta.in>`. The sending domain must be verified in Resend.

Deploy after adding the variables. Do not put the Resend API key in frontend code or commit it to Git. Resend domain verification (DNS records) is required before sending from your domain. The endpoint is `/api/contact` and includes input validation, length limits, origin checks and a honeypot field.

## Integrations

- Resume download uses a browser-native download.
- Contact form submits to the Vercel serverless endpoint; it no longer opens the visitor's email client.

Run `npm run build` locally before pushing to the production repository.
