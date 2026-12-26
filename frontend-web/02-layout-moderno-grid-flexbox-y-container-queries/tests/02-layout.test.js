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

describe('02-layout-moderno-grid-flexbox-y-container-queries', () => {
  it('implementa Grid intrínseco, Container Queries, subgrid, clamp y :has()', async () => {
    const css = await readFile(path.join(lessonsDir, '01_flexbox_y_grid_moderno.css'), 'utf-8');
    const html = await readFile(path.join(lessonsDir, '01_flexbox_y_grid_moderno.html'), 'utf-8');

    assert.equal(hasBalancedBraces(css), true);
    assert.match(css, /@layer\s+reset,\s*tokens,\s*layout,\s*components;/);
    assert.match(css, /repeat\(auto-fit,\s*minmax\(min\(100%,\s*18rem\),\s*1fr\)\)/);
    assert.match(css, /container-type:\s*inline-size/);
    assert.match(css, /@container\s+card\s*\(inline-size\s*>=\s*28rem\)/);
    assert.match(css, /subgrid/);
    assert.match(css, /:has\(\.badge-featured\)/);
    assert.match(html, /class="catalog-grid"/);
    assert.match(html, /class="card-shell"/);
  });
});
