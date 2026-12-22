import rss from '@astrojs/rss';
import { site } from '../config';
import { articleUrl, getPublishedNews } from '../lib/news';
import { categoryNames } from '../lib/topics';

export async function GET() {
  const articles = await getPublishedNews();
  return rss({
    title: `${site.name} | AI News`,
    description: site.description,
    site: site.url,
    customData: '<language>en</language>',
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.summary,
      pubDate: article.data.date,
      link: articleUrl(article),
      categories: [categoryNames[article.data.category]],
    })),
  });
}
