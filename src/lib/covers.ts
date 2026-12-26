import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// A cover is reused by home, topic listings and the article. Share in-flight work too.
const builds = new Map<string, ReturnType<typeof generateCover>>();

async function generateCover(src: string) {
  const source = await readFile(join('public', src));
  const { width, height } = await sharp(source).metadata();
  // Only generated, content-addressed files belong under this immutable URL prefix.
  const directory = 'covers';
  await mkdir(join('dist', directory), { recursive: true });

  const candidates = [];
  const widths = [288, 384, 576, 768, 960, 1280].filter(size => size < width);
  widths.push(Math.min(width, 1920));
  for (const size of widths) {
    const bytes = await sharp(source).resize(size).webp({ quality: 86 }).toBuffer();
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20);
    const name = `${hash}-${size}.webp`;
    await writeFile(join('dist', directory, name), bytes);
    candidates.push(`/${directory}/${name} ${size}w`);
  }
  return { width, height, srcset: candidates.join(', ') };
}

export function responsiveCover(src: string) {
  if (import.meta.env.DEV || !/^\/images\/[\w.-]+\.(png|jpe?g|webp)$/i.test(src)) return;
  if (!builds.has(src)) builds.set(src, generateCover(src));
  return builds.get(src);
}
