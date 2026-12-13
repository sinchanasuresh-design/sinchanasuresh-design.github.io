// @ts-check
import { defineConfig } from 'astro/config';

/* The web address the site lives at. If you ever buy your own domain, change it here. */
export default defineConfig({
  site: 'https://sinchanasuresh-design.github.io',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto', assets: 'assets/build' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false }
});
