# Daniel Mößner

Personal website and project archive, built with Astro and deployed as a static site on Netlify.

## Local development

Use Node 24 and run `npm ci`. Start the site with `npm run dev` at [localhost:4888](http://localhost:4888).

- `npm test` builds the site and checks internal links, assets, project listings and redirects.
- `npm run preview` serves the production build.

## Editing the site

- Edit the archive in `src/content/projects.ts`. Preserve existing slugs for links from Tortuga Webdesign. Entries with a cover appear on the homepage in archive order.
- Give each project a `metaTitle` that names the work and client. Only the CV title includes the author’s name. The project description doubles as the search and sharing summary unless you provide a shorter `metaDescription`.
- Astro generates 1200 × 630 JPEGs at `/og/` for link previews. Project cards show the name, year and a framed screenshot or illustration. Projects without an image use a title card. For other pages, add a matching entry to `src/content/previews.ts`. The two CV routes share one preview. Production images use `VITE_URL` from `.env.production`, independently of the canonical domain.
- Place original project screenshots in `public/images/projects/` as WebP files. The full screenshots load only on project pages.
- Edit the English CV in [src/content/cv.json](src/content/cv.json). The homepage uses the same name, email, phone and profile links. Add jobs under `history.Experience` and degrees under `history.Education`. Both appear under Career in the original CV layout. **Lebenslauf** under **So arbeite ich** opens `/cv/` in a new tab. Both `/cv/` and `/cv/print/` open the print dialog once the document has loaded.
- Articles live in `src/pages/artikel/`. The guide in `public/hilfestellungen/` keeps its original download path.

Netlify publishes `dist/`. The build uses Netlify’s `URL` for the sitemap and canonical links and falls back to the original personal site URL locally. Existing paths from both sites are mapped in `astro.config.mjs`.
