import type { APIRoute } from 'astro';
import { archiveTime } from '../lib/listing-window.mjs';
import { getPublishedNews } from '../lib/news';

export const GET: APIRoute = async () => {
  const articles = await getPublishedNews();
  const times = articles.map(({ data }) => archiveTime(data.date));
  const now = Date.now();

  return Response.json({
    today: times.filter((time) => time > now),
    archive: times.at(-1) ?? null,
  });
};
