import { site } from './config.ts';
import { listingPageSize } from './lib/listing-window.mjs';

const archiveUrl = new URL('/archive/', site.url).href;

function todayPage(pathname) {
  const match = pathname.match(/^\/today(?:\/(\d+))?\/?$/);
  return match ? Number(match[1] ?? 1) : 0;
}

function updateListing(response, { page, lastPage, hasArticles, now }) {
  const rewriter = new HTMLRewriter()
    .on('meta[name="robots"]', {
      element(element) {
        element.remove();
      },
    })
    .on('head', {
      element(element) {
        if (!hasArticles) element.append('<meta name="robots" content="noindex">', { html: true });
      },
    })
    .on('[data-listing-empty]', {
      element(element) {
        if (hasArticles) element.remove();
        else element.removeAttribute('hidden');
      },
    });

  if (page) {
    rewriter
      .on('[data-today-until]', {
        element(element) {
          if (Number(element.getAttribute('data-today-until')) <= now) element.remove();
        },
      })
      .on('.pagination', {
        element(element) {
          if (lastPage <= 1) element.remove();
        },
      })
      .on('[data-pagination-label]', {
        element(element) {
          element.setInnerContent(`Page ${page} of ${lastPage}`);
        },
      })
      .on('.pagination [rel="next"]', {
        element(element) {
          if (page === lastPage) element.replace('<span></span>', { html: true });
        },
      });
  } else {
    rewriter.on('[data-archive-at]', {
      element(element) {
        if (Number(element.getAttribute('data-archive-at')) > now) element.remove();
        else element.removeAttribute('hidden');
      },
    });
  }

  return rewriter.transform(response);
}

async function updateSitemap(response, { currentCount, lastPage, hasArchive, firstSitemap }) {
  // Astro generates these URL blocks. The archive can become eligible after the build.
  let xml = (await response.text()).replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (entry, url) => {
    if (url === archiveUrl) return '';
    const page = todayPage(new URL(url).pathname);
    return page && (!currentCount || page > lastPage) ? '' : entry;
  });

  if (firstSitemap && hasArchive) {
    xml = xml.replace('</urlset>', `<url><loc>${archiveUrl}</loc></url></urlset>`);
  }

  return new Response(xml, response);
}

function sendResponse(request, response) {
  const headers = new Headers(response.headers);
  for (const header of ['content-encoding', 'content-length', 'etag', 'last-modified']) headers.delete(header);
  headers.set('Cache-Control', 'no-store');
  return new Response(request.method === 'HEAD' ? null : response.body, { status: response.status, headers });
}

async function fetch(request, env) {
  const { pathname } = new URL(request.url);
  const page = todayPage(pathname);
  const archive = pathname === '/archive/' || pathname === '/archive';
  const sitemap = /^\/sitemap-\d+\.xml$/.test(pathname);
  if (!((page || archive || sitemap) && ['GET', 'HEAD'].includes(request.method))) {
    return env.ASSETS.fetch(request);
  }

  const asset = await env.ASSETS.fetch(new Request(request.url));
  if (!asset.ok) return sendResponse(request, asset);

  const timesAsset = await env.ASSETS.fetch(new URL('/listing-times.json', request.url));
  const times = await timesAsset.json();
  const now = Date.now();
  const currentCount = times.today.filter((time) => time > now).length;
  const lastPage = Math.ceil(currentCount / listingPageSize);
  const hasArchive = times.archive !== null && times.archive <= now;

  if (page > Math.max(1, lastPage)) {
    return new Response(null, {
      status: 302,
      headers: { Location: currentCount ? '/today/' : '/archive/', 'Cache-Control': 'no-store' },
    });
  }

  if (sitemap) {
    const result = await updateSitemap(asset, { currentCount, lastPage, hasArchive, firstSitemap: pathname === '/sitemap-0.xml' });
    return sendResponse(request, result);
  }

  return sendResponse(request, updateListing(asset, { page, lastPage, hasArticles: page ? currentCount > 0 : hasArchive, now }));
}

export default { fetch };
