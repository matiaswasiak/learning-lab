import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, it } from 'node:test';

const lessonsDir = path.join(import.meta.dirname, '..', 'lessons');

describe('01-html5-semantico-y-accesibilidad', () => {
  it('incluye landmarks semánticos, skip-link, label asociado y Popover API', async () => {
    const html = await readFile(path.join(lessonsDir, '01_semantica_y_accesibilidad.html'), 'utf-8');

    assert.match(html, /<html lang="es">/);
    assert.match(html, /<header>[\s\S]*<nav aria-label=/);
    assert.match(html, /<main id="contenido-principal">/);
    assert.match(html, /<a class="skip-link" href="#contenido-principal">/);
    assert.match(html, /<label for="email">/);
    assert.match(html, /<input[\s\S]*id="email"[\s\S]*aria-describedby="email-ayuda"/);
    assert.match(html, /popovertarget="ayuda-teclado"/);
    assert.match(html, /<div id="ayuda-teclado" popover>/);
  });

  it('usa picture, srcset, lazy loading, dimensiones explícitas y alt descriptivo', async () => {
    const html = await readFile(path.join(lessonsDir, '02_imagenes_y_media_responsiva.html'), 'utf-8');

    assert.match(html, /<picture>/);
    assert.match(html, /type="image\/avif"/);
    assert.match(html, /srcset=/);
    assert.match(html, /loading="lazy"/);
    assert.match(html, /decoding="async"/);
    assert.match(html, /aspect-ratio:\s*16\s*\/\s*9/);
    assert.match(html, /alt="[^"]{10,}"/);
  });
});
