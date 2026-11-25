# Lamuria Cyber Security (stage 1: home and menu structure)

48 static pages: homepage, 7 section landing pages, 40 submenu pages (5 Home + 35 others).

## Run
    npm install
    npm run dev      # local preview
    npm run build    # outputs dist/

## Edit
- `src/data/site.js` holds the brand name (`SITE.name`, `SITE.short`, `SITE.sub`), the navigation and every page's text.
- `src/layouts/Base.astro` holds the header, footer and SEO tags.
- `src/styles/global.css` holds the design.

## Deploy
See `docs/DEPLOY.md` (GitHub plus Cloudflare Pages).

## Publishing
See `docs/PUBLISHING.md`. Articles live in `content/` and each builds into `/articles/<slug>/`.

## Not built yet
Search and filters, pagination, per-type article templates, sections other than Intelligence tuned with sample content.

## Before launch checklist
- Replace the placeholder domain `lamuria-cyber-security.pages.dev` in `src/data/site.js`, `astro.config.mjs` and `public/robots.txt`.
- Replace `public/og-default.png` (placeholder social image, 1200x630) with your own artwork.
- Replace the starter copy on the Services and About Us pages.
- Each article needs `seo_title` (60 characters max) and `description` (70 to 160 characters). The build fails with a clear message if not.
