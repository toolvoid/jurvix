export const categories = ['models', 'tools', 'research', 'industry'] as const;
export type Category = typeof categories[number];

export const categoryNames = {
  models: 'Models',
  tools: 'Tools',
  research: 'Research',
  industry: 'Industry',
} satisfies Record<Category, string>;

export const sections = [
  { id: 'today', title: 'Today', description: 'AI news published on Jurvix in the last 24 hours.' },
  { id: 'models', title: 'Models', description: 'AI model launches, features, limits, pricing, benchmarks, and comparisons.' },
  { id: 'tools', title: 'Tools', description: 'AI products, developer tools, and the workflows they change.' },
  { id: 'research', title: 'Research', description: 'AI papers, evaluations, and findings worth understanding.' },
  { id: 'industry', title: 'Industry', description: 'AI policy, laws, company news, and community reactions.' },
] as const;

export function toSlug(text: string) {
  return text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

export function tagUrl(tag: string) {
  return `/tags/${encodeURIComponent(toSlug(tag) || tag)}/`;
}
