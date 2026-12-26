/**
 * Lección 01 — Módulos `node:*`, `import.meta.dirname` y `node:fs/promises`.
 *
 * Documentación oficial:
 * - ESM `import.meta.dirname`: https://nodejs.org/api/esm.html#importmetadirname
 * - FS Promises: https://nodejs.org/api/fs.html#promises-api
 */

import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

export function getRuntimeSummary() {
  return {
    nodeVersion: process.versions.node,
    platform: os.platform(),
    arch: os.arch(),
    cpuCount: os.availableParallelism(),
    currentDir: path.basename(import.meta.dirname),
  };
}

// Demostración limpia de lectura/escritura atómica en directorio temporal (cero basura en el repo)
export async function roundTripJsonFile(data) {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'learning-lab-node-'));
  try {
    const filePath = path.join(tempDir, 'snapshot.json');
    await writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    const raw = await readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  console.log('Entorno Node.js:', getRuntimeSummary());
  console.log('Round-trip JSON:', await roundTripJsonFile({ status: 'ok', version: 24 }));
}
