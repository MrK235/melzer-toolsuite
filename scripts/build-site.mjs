import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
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
await copyFiles([
  'index.html',
  'tools.json',
  'manifest.webmanifest',
  'service-worker.js',
  'shared',
  'icons'
]);

// Alte Suite-Unterpfade bleiben nutzbar und leiten auf die eigenständigen Pages weiter.
const catalogue = JSON.parse(await readFile(path.join(root, 'tools.json'), 'utf8'));
for (const tool of catalogue) {
  const legacyDir = path.join(output, 'tools', tool.id);
  await mkdir(legacyDir, { recursive: true });
  const target = JSON.stringify(tool.href);
  await writeFile(path.join(legacyDir, 'index.html'), `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${tool.href}"><title>${tool.name} · MELZER</title></head>
<body><p>Weiter zu <a href=${target}>${tool.name}</a> …</p><script>location.replace(${target})</script></body></html>\n`);
}
console.log(`MELZER ToolSuite als Hub erstellt: ${output}`);
