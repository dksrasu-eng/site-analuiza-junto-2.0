import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'public/assets/analuiza');
const output = path.join(dir, 'responsive');
await fs.mkdir(output, { recursive: true });
const photos = Object.fromEntries(['profissional', 'evento', 'post-reflexao', 'post-perguntas', 'post-viver'].map(name => [name, `${name}.jpg`]));
const manifest = {};
for (const [name, source] of Object.entries(photos)) {
  const file = path.join(root, 'notes/analuiza', source);
  const optimized = await sharp(file).rotate().resize({width:1440,withoutEnlargement:true}).webp({quality:84}).toBuffer({resolveWithObject:true});
  const {width, height} = optimized.info;
  await fs.writeFile(path.join(dir, `${name}.webp`), optimized.data);
  const sources = [];
  for (const size of [...new Set([96, 240, 480, 960, width].filter(w => w <= width))].sort((a,b) => a-b)) {
    const filename = `${name}-${size}.webp`;
    await sharp(optimized.data).resize({width: size, withoutEnlargement: true}).webp({quality: 82}).toFile(path.join(output, filename));
    sources.push({width: size, src: `/assets/analuiza/responsive/${filename}`});
  }
  manifest[`/assets/analuiza/${name}.webp`] = {width, height, sources};
}
await fs.writeFile(path.join(root, 'src/data/imageManifest.json'), JSON.stringify(manifest, null, 2)+'\n');
console.log('Generated responsive WebP assets from public official Instagram photos.');
