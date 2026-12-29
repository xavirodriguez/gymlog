import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const datasetUrl =
  'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/data/exercises.json';
const sourcePrefix = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/';
const publicRoot = join(process.cwd(), 'public');
const catalogPath = join(process.cwd(), 'src/data/exercisesData.ts');
const skipExisting = process.argv.includes('--skip-existing');
const concurrency = 8;

function hasValidMagic(relativePath, buf) {
  if (!buf || buf.length < 6) return false;
  if (relativePath.endsWith('.jpg') || relativePath.endsWith('.jpeg')) {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (relativePath.endsWith('.gif')) {
    const header = buf.subarray(0, 6).toString('ascii');
    return header === 'GIF87a' || header === 'GIF89a';
  }
  return buf.length > 0;
}

async function isExistingValid(outputPath, relativePath) {
  try {
    const info = await stat(outputPath);
    if (info.size === 0) return false;
    const buf = await readFile(outputPath);
    return hasValidMagic(relativePath, buf);
  } catch {
    return false;
  }
}

async function fetchWithRetry(url, attempts = 3) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (i < attempts) {
        await new Promise((r) => setTimeout(r, 300 * i));
      }
    }
  }
  throw lastError;
}

const dataset = await fetch(datasetUrl).then((response) => {
  if (!response.ok) throw new Error(`Dataset download failed: ${response.status}`);
  return response.json();
});

const media = [
  ...new Set(dataset.flatMap((exercise) => [exercise.image, exercise.gif_url].filter(Boolean)))
];

let downloaded = 0;
let skipped = 0;
let failed = 0;
let cursor = 0;

async function worker() {
  while (cursor < media.length) {
    const relativePath = media[cursor++];
    const outputPath = join(publicRoot, 'exercises', relativePath);
    if (skipExisting && (await isExistingValid(outputPath, relativePath))) {
      skipped++;
      continue;
    }

    await mkdir(dirname(outputPath), { recursive: true });
    try {
      const buf = await fetchWithRetry(`${sourcePrefix}${relativePath}`);
      if (!hasValidMagic(relativePath, buf)) {
        throw new Error('Invalid media magic header');
      }
      await writeFile(outputPath, buf);
      downloaded++;
    } catch (error) {
      failed++;
      console.error(`Failed ${relativePath}: ${error.message}`);
      process.exitCode = 1;
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));

const catalog = await readFile(catalogPath, 'utf8');
const updatedCatalog = catalog
  .replaceAll(sourcePrefix, 'exercises/')
  .replaceAll('"/exercises/images/', '"exercises/images/')
  .replaceAll('"/exercises/videos/', '"exercises/videos/');

if (updatedCatalog !== catalog) {
  await writeFile(catalogPath, updatedCatalog, 'utf8');
}

console.log(
  `Exercise media sync finished: ${downloaded} downloaded, ${skipped} skipped, ${failed} failed (total ${media.length}).`
);
console.log('Source: hasaneyldrm/exercises-dataset; usage: non-commercial only.');
