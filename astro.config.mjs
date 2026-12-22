import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeRaw from 'rehype-raw';
import { site } from './src/config.ts';
import { articleLinks } from './src/lib/article-links.ts';

const outDir = './dist/';
const outputUrl = new URL(outDir, import.meta.url);

export default defineConfig({
  site: site.url,
  output: 'static',
  outDir,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [sitemap({
    filter: (url) => !['/search/', '/404/'].includes(new URL(url).pathname),
    async serialize(item) {
      const { pathname } = new URL(item.url);
      if (!pathname.startsWith('/tags/')) return item;

      // Use the published tag page's robots directive to decide sitemap inclusion.
      const html = await readFile(new URL(`.${pathname}index.html`, outputUrl), 'utf8');
      return html.includes('<meta name="robots" content="noindex, follow"') ? undefined : item;
    },
  })],
  markdown: {
    processor: unified({
      syntaxHighlight: false,
      rehypePlugins: [rehypeRaw, articleLinks],
    }),
  },
});
