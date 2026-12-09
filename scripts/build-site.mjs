import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist-site');

async function copyFiles(files) {
  for (const file of files) {
    const target = path.join(output, file);
    await mkdir(path.dirname(target), { recursive: true });
    await cp(path.join(root, file), target, { recursive: true });
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await copyFiles(['index.html', 'tools.json', 'shared'], output);

await copyFiles([
  'tools/rohr-runner/index.html',
  'tools/rohr-runner/manifest.webmanifest',
  'tools/rohr-runner/sw.js',
  'tools/rohr-runner/src',
  'tools/rohr-runner/data',
  'tools/rohr-runner/icons',
  'tools/rohr-runner/vendor'
], output);

await copyFiles([
  'tools/f-gase-navigator/index.html',
  'tools/f-gase-navigator/manifest.webmanifest',
  'tools/f-gase-navigator/service-worker.js',
  'tools/f-gase-navigator/css',
  'tools/f-gase-navigator/js',
  'tools/f-gase-navigator/data',
  'tools/f-gase-navigator/assets',
  'tools/f-gase-navigator/icons'
], output);

await copyFiles(['tools/pdf-plan-messwerkzeug/index.html'], output);
console.log(`GitHub-Pages-Dateien erstellt: ${output}`);
