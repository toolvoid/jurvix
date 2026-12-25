# Jurvix

Jurvix is an English-language AI news site built with Astro, Markdown, plain CSS, and Pagefind. Astro generates the entire site into `dist/`. Search runs in the browser on the search page and uses a local index generated during the build.

## Run locally

Use Node.js 24, with the exact build version listed in `.node-version`.

```sh
npm ci
npm run dev
```

Open the local URL Astro prints. To test search, first generate the index and then serve the built site locally.

```sh
npm run build
npm run preview
```

The build prints the total number of files in `dist/` after Pagefind finishes. On Windows PowerShell, use `npm.cmd` in place of `npm` if script execution is disabled.

## Add an article

Create a Markdown file in `src/content/news/`. Use a distinct kebab-case filename such as `openai-gpt-update.md`. It becomes `/news/openai-gpt-update/`. Keep filenames stable after publication so existing links keep working.

```markdown
---
title: "A short, descriptive headline"
date: 2026-12-21
summary: "A one-sentence explanation for cards, feeds, and search engines."
category: models
draft: true
---

Start with what changed and who it affects.

## What changed

Summarize the announcement and link to the original source.

## Why this matters

Explain what the change means for readers.
```

1. Run `npm run dev` and open `/news/openai-gpt-update/` on the local address Astro prints. The page displays a Draft badge.
2. When the story is ready, set `draft: false`. Run `npm run build` and use `npm run preview` to check the article, listings, and search index before deploying.

Draft previews exist on the development server. Production builds exclude drafts from article pages, listings, search, and RSS.

The `category` field is required. Use `models`, `tools`, `research`, or `industry`; missing or invalid values fail content validation. When publishing, set `date` to the publication time with a time-zone offset, such as `2026-12-24T18:30:00+05:30`. Today shows the article for 24 hours from that time, then Archive lists it by year and month. Its article URL and category listing stay available. Existing date-only values are read as midnight UTC, and displayed dates use UTC. The remaining fields are optional.

| Field | Value |
| --- | --- |
| `tags` | An array of labels such as `[Evaluation, On-device AI]`. Each label generates a tag page. Tag pages with fewer than two published articles are marked `noindex` and omitted from the sitemap. |
| `image` | A cover image URL. Put local files under `public/images/` and reference them as `/images/filename.webp`. Use Markdown image syntax with alt text for informational images within the story. |
| `imageAlt` | A short description of the cover image for readers who cannot see it. Required when `image` is set. |
| `source` | The original source URL. |
| `sourceName` | The label for the source link. When omitted, the link shows the source hostname. |
| `updated` | The date of the latest revision. |
| `sponsored` | Set to `true` for a paid story. The default is `false`. |
| `sponsor` | The sponsor’s name, displayed when `sponsored` is `true`. |
| `draft` | Set to `true` to exclude an article from pages, feeds, and search. The default is `false`. |

The repository ships with three fictional sample articles marked as drafts. Add published articles to populate the site and its search index.

Use an HTML link with `rel="sponsored"` for affiliate links in an article. Jurvix adds a visible Sponsored label next to the link and preserves the external link attributes.

## Deploy to Cloudflare Workers

The production Worker builds from `main`. Workers Builds uses `npm run build` followed by `npx wrangler deploy`. The Wrangler configuration serves the static Astro output from `dist/`, including `/rss.xml`, `/robots.txt`, `/sitemap-index.xml`, and the custom `404.html`.

The Worker applies the 24-hour cutoff to Today, Archive, and the sitemap on request, so articles move between the listings without a rebuild. To preview the Worker locally, build the site and run `npx wrangler dev`.

Cloudflare applies `public/_headers` to the deployed static output. Those rules prevent cross-origin framing and set long browser caching for fingerprinted `/_astro/` assets. The production build also applies Astro’s script policy when AdSense is disabled. The base Cloudflare headers apply with either ad setting.

See the [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) and [static assets guide](https://developers.cloudflare.com/workers/static-assets/binding/).

## Configure ads

When you are ready to enable AdSense, set `adsensePublisherId` in `src/config.ts` and add your authorized seller records to `public/ads.txt`. An empty publisher ID omits the AdSense script from the generated site. Sponsorship labels and link attributes are controlled by individual articles.
