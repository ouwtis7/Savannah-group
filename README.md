# Savanna Group redesign

Run `npm run dev` from this directory, then open http://127.0.0.1:4173.

The deployable website is in `dist/`. No build or dependencies are required. `npm run check` checks JavaScript syntax.

## Content and design

Content and photography are sourced from https://www.thesavannagroup.com/. The original homepage was available in indexed content at the time of research; the live root displays a coming-soon page. Some older routes are unavailable. Insights links intentionally point to the original site and depend on its availability. Contact actions open the visitor's email app; there is no form backend.

Visual reference: https://ovo-openbrief.framer.website/. The user's sampled primary color is #00688B. See DESIGN.md and .impeccable/design.json for the implemented system. Original raster and font URLs are recorded in ASSET-SOURCES.json.

## Verification

Browser checks passed at 390, 768, 1024 and 1440px: horizontal overflow, image decoding, mobile navigation and Escape, expandable services and biographies, theme switching, runtime errors, motion completion, and duplicate text. Review screenshots are in .impeccable/review/.

## Hosting

A private Sites project was registered and its identity is preserved in .openai/hosting.json. Source upload and publication are pending user authorization after automatic approval review blocked the external upload. No source was pushed and no version was deployed.

## Dedicated pages
Navigation uses Savanna’s original labels: Home, About us, What we do, Join our team, Blog, Get in touch. Additional Approach and Our People pages are linked from About and the footer. Two local article summaries link to the original source articles. Role links point to Savanna’s original PDFs; availability must be checked with Savanna.

Run npm run build to regenerate HTML pages from build-pages.mjs and src/home.html. Shared styles are dist/styles.css and dist/pages.css; shared interaction code is dist/app.js. The contact form prepares a mailto draft and supports copying enquiry text; it does not submit to a server.

## Contact form email delivery
Run the Node server (`npm run dev`); static-only hosting cannot process `/api/contact`.
The form posts to this endpoint and sends through Nodemailer SMTP to `info@savannahgroup.com`.
Populate the ignored `.env` file with SMTP_HOST, SMTP_PORT (587 for STARTTLS or 465 for TLS), SMTP_USER, SMTP_PASS, and SMTP_FROM (a sender authorized by your email host). Restart the server after configuration changes. Never place credentials in dist or commit them.
The visitor's address is Reply-To; all five form fields are included in the message. A successful response means the SMTP server accepted the recipient. Mailbox arrival still depends on your email provider.
Until credentials are configured, submissions return an error and retain the visitor's input. No email is sent and no success is claimed. The endpoint validates input, limits request size, and rate-limits requests by connection IP.
