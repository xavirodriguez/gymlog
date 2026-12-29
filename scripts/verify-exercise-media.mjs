import { existsSync, openSync, readFileSync, readSync, readdirSync, statSync, closeSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const catalogPath = join(root, 'src/data/exercisesData.ts');
const routinesPath = join(root, 'src/data/defaultRoutines.ts');
const publicRoot = join(root, 'public');
const distRoot = join(root, 'dist');
const checkDist = process.argv.includes('--check-dist') || existsSync(distRoot);

function readMagic(filePath) {
  const fd = openSync(filePath, 'r');
  try {
    const buf = Buffer.alloc(12);
    const bytes = readSync(fd, buf, 0, 12, 0);
    return { buf, bytes };
  } finally {
    closeSync(fd);
  }
}

function isValidMediaFile(filePath, expectedKind) {
  if (!existsSync(filePath)) return 'missing';
  const size = statSync(filePath).size;
  if (size === 0) return 'empty';
  const { buf, bytes } = readMagic(filePath);
  if (bytes < 12) return 'truncated';
  if (filePath.endsWith('.webp')) {
    const riff = buf.subarray(0, 4).toString('ascii') === 'RIFF';
    const webp = buf.subarray(8, 12).toString('ascii') === 'WEBP';
    return riff && webp ? null : 'invalid-webp';
  }
  if (expectedKind === 'image') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff ? null : 'invalid-jpeg';
  }
  const ascii = buf.subarray(0, 6).toString('ascii');
  return ascii === 'GIF87a' || ascii === 'GIF89a' ? null : 'invalid-gif';
}

const catalogRaw = readFileSync(catalogPath, 'utf8');
const match = catalogRaw.match(/EXERCISES_DATASET:\s*Exercise\[\]\s*=\s*(\[[\s\S]*\]);/);
if (!match) {
  console.error('Could not parse EXERCISES_DATASET from src/data/exercisesData.ts');
  process.exit(1);
}

const exercises = JSON.parse(match[1]);
const errors = [];
const exerciseIds = new Set();

for (const ex of exercises) {
  exerciseIds.add(ex.id);
  for (const [field, kind] of [
    ['image', 'image'],
    ['gifUrl', 'gif']
  ]) {
    const val = ex[field];
    if (!val) {
      errors.push(`${ex.id}: missing ${field}`);
      continue;
    }
    if (/^https?:\/\//i.test(val)) {
      errors.push(`${ex.id}: external URL in ${field}: ${val}`);
      continue;
    }
    if (val.startsWith('/')) {
      errors.push(`${ex.id}: leading slash breaks APK/relative base in ${field}: ${val}`);
      continue;
    }
    const pubFile = join(publicRoot, val);
    const pubIssue = isValidMediaFile(pubFile, kind);
    if (pubIssue) {
      errors.push(`${ex.id}: public/${val} -> ${pubIssue}`);
    }
    if (checkDist) {
      const distFile = join(distRoot, val);
      const distIssue = isValidMediaFile(distFile, kind);
      if (distIssue) {
        errors.push(`${ex.id}: dist/${val} -> ${distIssue}`);
      }
    }
  }
}

// Verify default routines reference real catalog IDs
const routinesRaw = readFileSync(routinesPath, 'utf8');
const routineIds = [...routinesRaw.matchAll(/exerciseId:\s*'([^']+)'/g)].map((m) => m[1]);
for (const rid of routineIds) {
  if (!exerciseIds.has(rid)) {
    errors.push(`defaultRoutines.ts: unknown exerciseId "${rid}"`);
  }
}

if (checkDist) {
  const distIndexPath = join(distRoot, 'index.html');
  if (!existsSync(distIndexPath)) {
    errors.push('dist/index.html missing');
  } else {
    const distHtml = readFileSync(distIndexPath, 'utf8');
    if (/ (src|href)="\/assets\//.test(distHtml)) {
      errors.push('dist/index.html contains root-absolute /assets/ path (set base: "./" in vite.config.ts)');
    }
  }

  const distAssetsDir = join(distRoot, 'assets');
  if (existsSync(distAssetsDir)) {
    for (const file of readdirSync(distAssetsDir)) {
      if (!file.endsWith('.js')) continue;
      const js = readFileSync(join(distAssetsDir, file), 'utf8');
      if (js.includes('raw.githubusercontent.com')) {
        errors.push(`dist/assets/${file} still references raw.githubusercontent.com`);
      }
      if (js.includes('"/exercises/')) {
        errors.push(`dist/assets/${file} still contains root-absolute "/exercises/" paths`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`Media verification FAILED with ${errors.length} error(s):`);
  for (const err of errors.slice(0, 20)) console.error(' -', err);
  if (errors.length > 20) console.error(` ... and ${errors.length - 20} more.`);
  process.exit(1);
}

console.log(
  `Verified ${exercises.length} exercises (${routineIds.length} routine refs, public/exercises OK${
    checkDist ? ', dist/ OK' : ''
  }).`
);
