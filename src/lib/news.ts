import { getCollection, type CollectionEntry } from 'astro:content';
import { tagUrl } from './topics';

export type Article = CollectionEntry<'news'>;

const fullDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const monthAndYear = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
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

export function formatMonth(date: Date) {
  return monthAndYear.format(date);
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
