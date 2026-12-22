export const categories = ['models', 'tools', 'research', 'news'] as const;
export type Category = typeof categories[number];

export const categoryNames = {
  models: 'Models',
  tools: 'Tools',
  research: 'Research',
  news: 'News',
} satisfies Record<Category, string>;

export const sections = [
  { id: 'today', title: 'Today', description: 'The latest AI news from across Jurvix, in publication order.' },
  { id: 'models', title: 'Models', description: 'New AI models, major updates, and what they can do.' },
  { id: 'tools', title: 'Tools', description: 'AI products, developer tools, and the workflows they change.' },
  { id: 'research', title: 'Research', description: 'AI papers, evaluations, and findings worth understanding.' },
] as const;

export function toSlug(text: string) {
  return text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

export function tagUrl(tag: string) {
  return `/tags/${encodeURIComponent(toSlug(tag) || tag)}/`;
}
