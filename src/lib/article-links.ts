import { visit } from 'unist-util-visit';
import { site } from '../config.ts';

const siteHosts = new Set([new URL(site.url).hostname, `www.${new URL(site.url).hostname}`]);

export function externalLinkAttributes(href: string, sponsored = false) {
  const url = URL.parse(href, site.url);
  if (!url || !['http:', 'https:', 'ftp:'].includes(url.protocol) || siteHosts.has(url.hostname)) {
    return undefined;
  }

  return {
    target: '_blank',
    rel: sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer',
  };
}

export function articleLinks() {
  return (tree: import('hast').Root, file: import('vfile').VFile) => {
    const frontmatter = file.data.astro?.frontmatter as { sponsored?: boolean } | undefined;

    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'a' || typeof node.properties.href !== 'string') return;
      const existingRel = node.properties.rel;
      const rel = Array.isArray(existingRel) ? existingRel : String(existingRel ?? '').split(/\s+/);
      const markedSponsored = rel.some((token) => String(token).toLowerCase() === 'sponsored');
      const attributes = externalLinkAttributes(node.properties.href, frontmatter?.sponsored || markedSponsored);
      if (!attributes && !markedSponsored) return;

      if (attributes) node.properties.target = attributes.target;
      const requiredRel = attributes?.rel ?? 'sponsored noopener';
      node.properties.rel = [...new Set([...requiredRel.split(' '), ...rel.filter(Boolean)])];

      if (markedSponsored && parent && index !== undefined) {
        parent.children.splice(index + 1, 0, { type: 'text', value: ' ' }, {
          type: 'element',
          tagName: 'span',
          properties: { className: ['sponsored-label'], dataPagefindIgnore: '' },
          children: [{ type: 'text', value: 'Sponsored' }],
        });
        return index + 3;
      }
    });
  };
}
