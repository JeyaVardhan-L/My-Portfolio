// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site lives: the custom domain, served from the root.
// (The domain itself is set in the repo's Settings → Pages; DNS is at name.com.)
const SITE = 'https://jeyavardhan.dev';
const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [sitemap()],
  // Old links keep working: Idea Bucket was renamed Scripta, Writing became
  // Blog, and About is now the top of the home page.
  redirects: {
    '/about': '/#about',
    '/projects/idea-bucket': '/projects/scripta/',
    '/writing': '/blog/',
    '/writing/[slug]': '/blog/[slug]',
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
    },
  },
});
