import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Change `site` to your real domain once Cloudflare assigns it (or your custom domain).
export default defineConfig({
  site: 'https://lamuria-cyber-security.pages.dev',
  // Directory format with trailing slashes (/intelligence/) is what Cloudflare Pages serves
  // without redirects. File format (.html URLs) would be redirected by Cloudflare.
  build: { format: 'directory' },
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (u) => !u.includes('/search/') })],
});
