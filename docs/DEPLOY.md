# Deploying to GitHub and Cloudflare Pages

## 0. Install once
- Node.js 22 LTS (nodejs.org) and Git (git-scm.com).

## 1. Test locally
Open a terminal in the folder that contains `package.json`, then:

    npm install
    npm run build      # should report about 138 pages (home, 7 sections, 40 submenu pages, search, one per article: 89 at launch)
    npm run preview    # open the address it prints

Commit the `package-lock.json` that `npm install` creates.

## 2. Push to GitHub
Create an empty repository at github.com/new (no README). Then, in the same folder:

    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
    git push -u origin main

`package.json`, `src/`, `content/` and `public/` must sit at the top level of the repository, not inside an extra folder.

## 3. Connect Cloudflare Pages
1. Cloudflare dashboard: Workers & Pages, Create application, Pages, Connect to Git.
2. Authorize GitHub and choose the repository.
3. Production branch `main`. Framework preset Astro. Build command `npm run build`. Build output directory `dist`.
4. Save and Deploy. If the build complains about the Node version, add an environment variable `NODE_VERSION` = `22` and retry.
5. Your site appears at `https://<project-name>.pages.dev`.

## 4. After the first deploy
- Replace the placeholder domain in `astro.config.mjs`, `src/data/site.js` and `public/robots.txt` with your real address, then push.
- Optional custom domain: Pages project, Custom domains, Set up a custom domain.
- Submit `/sitemap-index.xml` in Google Search Console.

## 5. Publishing articles
See `docs/PUBLISHING.md`. Every commit to `main` triggers a rebuild, and each build counts toward Cloudflare's monthly free build limit.
