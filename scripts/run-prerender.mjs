import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const entryFile = path.join(rootDir, 'scripts', 'prerender-seo.ts');
const cacheDir = path.join(rootDir, 'node_modules', '.cache');
const outFile = path.join(cacheDir, 'prerender-seo.mjs');

fs.mkdirSync(cacheDir, { recursive: true });

try {
  await build({
    entryPoints: [entryFile],
    outfile: outFile,
    bundle: true,
    platform: 'node',
    format: 'esm',
    packages: 'external',
    jsx: 'automatic',
    logLevel: 'silent'
  });

  const mod = await import(`${pathToFileURL(outFile).href}?t=${Date.now()}`);
  if (typeof mod.runPrerender !== 'function') {
    throw new Error('scripts/prerender-seo.ts must export runPrerender()');
  }
  await mod.runPrerender(rootDir);
} finally {
  if (fs.existsSync(outFile)) {
    fs.unlinkSync(outFile);
  }
}
