import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://me.endscom.com',
  markdown: {
    // Comments in the default theme don't reach a 4.5:1 contrast.
    shikiConfig: { theme: 'dark-plus' }
  },
  integrations: [mdx(), sitemap(), tailwind()]
});