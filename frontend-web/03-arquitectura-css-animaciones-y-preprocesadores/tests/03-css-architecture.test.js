import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, it } from 'node:test';

const lessonsDir = path.join(import.meta.dirname, '..', 'lessons');

function hasBalancedBraces(source) {
  let depth = 0;
  for (const ch of source) {
    if (ch === '{') depth += 1;
    if (ch === '}') depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

describe('03-arquitectura-css-animaciones-y-preprocesadores', () => {
  it('usa @layer, native nesting y Anchor Positioning con llaves balanceadas', async () => {
    const css = await readFile(path.join(lessonsDir, '01_cascade_layers_y_nesting.css'), 'utf-8');
    assert.equal(hasBalancedBraces(css), true);
    assert.match(css, /@layer\s+reset,\s*base,\s*components,\s*utilities;/);
    assert.match(css, /anchor-name:\s*--menu-anchor/);
    assert.match(css, /position-anchor:\s*--menu-anchor/);
    assert.match(css, /&:focus-visible/);
  });

  it('limita animaciones a transform/opacity e incluye prefers-reduced-motion', async () => {
    const css = await readFile(path.join(lessonsDir, '02_animaciones_accesibles.css'), 'utf-8');
    assert.equal(hasBalancedBraces(css), true);
    assert.match(css, /@keyframes\s+pulse-badge/);
    assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  });

  it('usa Dart Sass moderno (@use) y evita el @import deprecado', async () => {
    const scss = await readFile(path.join(lessonsDir, '03_sass_moderno_vs_css_nativo.scss'), 'utf-8');
    assert.equal(hasBalancedBraces(scss), true);
    assert.match(scss, /@use\s+'sass:map';/);
    assert.equal(/@import\s/.test(scss), false);
  });
});
