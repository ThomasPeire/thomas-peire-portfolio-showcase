import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const source = 'public/screenshots';
const thumbs = 'public/thumbs/screenshots';
const previews = 'public/previews/screenshots';
const images = (await readdir(source)).filter(file => file.endsWith('.webp'));

// Remove obsolete derivatives so a removed screenshot cannot be published again.
for (const directory of [thumbs, previews]) {
  await mkdir(directory, { recursive: true });
  for (const file of await readdir(directory)) {
    if (file.endsWith('.webp') && !images.includes(file)) await rm(`${directory}/${file}`);
  }
}

for (const file of images) {
  const original = await readFile(`${source}/${file}`);
  const image = sharp(original);
  const { width, height } = await image.metadata();
  await image.clone().resize(160, 160, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 72 }).toFile(`${thumbs}/${file}`);
  const preview = await image.resize({ width: width < height ? 560 : 800, withoutEnlargement: true })
    .webp({ quality: 85 }).toBuffer();
  // Screenshots with flat colours can be smaller before resampling.
  await writeFile(`${previews}/${file}`, preview.length < original.length ? preview : original);
}
