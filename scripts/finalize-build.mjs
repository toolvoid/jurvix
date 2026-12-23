import { readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { close, createIndex } from 'pagefind';

const dist = new URL('../dist/', import.meta.url);
const searchBundle = new URL('pagefind/', dist);
// Jurvix uses the search API directly, so the bundled widgets are unused.
const unusedAssets = [
  'pagefind-ui.css',
  'pagefind-ui.js',
  'pagefind-modular-ui.css',
  'pagefind-modular-ui.js',
  'pagefind-component-ui.css',
  'pagefind-component-ui.js',
  'pagefind-highlight.js',
];

try {
  const { index, errors } = await createIndex({ maxFragments: 256 });
  if (!index || errors.length) throw new Error(errors.join('\n') || 'Could not start Pagefind.');

  const indexed = await index.addDirectory({
    path: fileURLToPath(dist),
    glob: 'news/*/index.html',
  });
  if (indexed.errors.length) throw new Error(indexed.errors.join('\n'));

  if (indexed.page_count > 0) {
    const written = await index.writeFiles({ outputPath: fileURLToPath(searchBundle) });
    if (written.errors.length) throw new Error(written.errors.join('\n'));
    await Promise.all(unusedAssets.map((name) => rm(new URL(name, searchBundle), { force: true })));
  }
  console.log(`Pagefind indexed ${indexed.page_count} published articles.`);
} finally {
  await close();
}

const entries = await readdir(dist, { recursive: true, withFileTypes: true });
const privateNames = new Set(['.env', '.dev.vars', '.git', '.npmrc', '.wrangler']);
const privateEntry = entries.find(({ name }) => {
  const lower = name.toLowerCase();
  return privateNames.has(lower) || lower.startsWith('.env.') || lower.startsWith('.dev.vars.');
});
if (privateEntry) throw new Error(`Private build input ${privateEntry.name} found in dist/. Check public/ and other build inputs.`);

const fileCount = entries.filter((entry) => entry.isFile()).length;
console.log(`Total files in dist/: ${fileCount}`);
