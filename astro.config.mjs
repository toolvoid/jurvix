import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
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

// Jurvix's analytics loader is consent-gated. Keep the CSP strict and allow only the required GA endpoints.
const analyticsSource = await readFile(new URL('./src/scripts/analytics-consent.js', import.meta.url), 'utf8');
const analyticsHash = `sha256-${createHash('sha256').update(analyticsSource.replace(/\r\n?/g, '\n')).digest('base64')}`;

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
        "connect-src 'self' https://cloudflareinsights.com https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com",
      ],
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com', 'https://www.googletagmanager.com'],
        hashes: [themeHash, analyticsHash],
      },
    },
  },
  devToolbar: { enabled: false },
  integrations: [sitemap({
    filter(url) {
      const { pathname } = new URL(url);
      // The sitemap runs after Astro renders its production pages.
      const html = readFileSync(new URL(`.${pathname}index.html`, outputUrl), 'utf8');
      const [head] = html.split('</head>', 1);
      return !head.includes('<meta name="robots" content="noindex"');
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
