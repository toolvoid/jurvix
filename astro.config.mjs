import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeRaw from 'rehype-raw';
import { site } from './src/config.ts';
import { articleLinks } from './src/lib/article-links.ts';

const outDir = './dist/';
const outputUrl = new URL(outDir, import.meta.url);
const themeSource = await readFile(new URL('./src/scripts/theme.js', import.meta.url), 'utf8');
// HTML normalizes line endings when the browser reads an inline script.
const themeHash = `sha256-${createHash('sha256').update(themeSource.replace(/\r\n?/g, '\n')).digest('base64')}`;

export default defineConfig({
  site: site.url,
  output: 'static',
  outDir,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  // AdSense loads additional scripts dynamically. The Cloudflare response headers still apply.
  security: {
    csp: !site.adsensePublisherId?.trim() && {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "object-src 'none'",
        "form-action 'self'",
        "img-src 'self' https:",
        "connect-src 'self' https://cloudflareinsights.com",
      ],
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com'],
        hashes: [themeHash],
      },
    },
  },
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
    syntaxHighlight: false,
    processor: unified({
      syntaxHighlight: false,
      rehypePlugins: [rehypeRaw, articleLinks],
    }),
  },
});
