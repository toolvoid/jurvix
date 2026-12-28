import { getCollection, type CollectionEntry } from 'astro:content';
import { tagUrl } from './topics';

export type Article = CollectionEntry<'news'>;

const fullDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const monthName = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  timeZone: 'UTC',
});

export function compareArticles(a: Article, b: Article) {
  return b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id, 'en');
}

export async function getPublishedNews() {
  return (await getCollection('news', ({ data }) => !data.draft)).sort(compareArticles);
}

export function articleUrl(article: Article) {
  return `/news/${encodeURIComponent(article.id)}/`;
}

export function formatDate(date: Date) {
  return fullDate.format(date);
}

export function readingMinutes(article: Article) {
  const prose = (article.body ?? article.data.summary)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  const words = prose.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 225));
}

export function formatMonth(date: Date) {
  return monthName.format(date);
}

export function groupByTag(articles: Article[]) {
  const groups = new Map<string, { name: string; articles: Article[] }>();

  for (const article of articles) {
    const tags = new Map((article.data.tags ?? []).map((tag) => [tagUrl(tag), tag]));
    for (const [url, name] of tags) {
      if (!groups.has(url)) groups.set(url, { name, articles: [] });
      groups.get(url)!.articles.push(article);
    }
  }

  return groups;
}
