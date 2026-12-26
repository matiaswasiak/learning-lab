import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { disposeSceneGraph } from '../lessons/01_webgpu_escena_y_disposal.js';
import {
  ShirtCustomizerState,
  damp,
  getContrastingTextColor,
} from '../projects/shirt-customizer/state.js';

describe('04-threejs-3d', () => {
  it('libera geometrías, materiales y texturas en disposeSceneGraph', () => {
    const disposed = [];
    const scene = {
      children: [
        {
          geometry: { dispose: () => disposed.push('geo') },
          material: {
            map: { dispose: () => disposed.push('tex') },
            dispose: () => disposed.push('mat'),
          },
          children: [],
        },
      ],
    };

    const stats = disposeSceneGraph(scene);
    assert.deepEqual(stats, { geometries: 1, materials: 1, textures: 1 });
    assert.deepEqual(disposed, ['geo', 'tex', 'mat']);
  });

  it('valida colores hex, calcula contraste WCAG y aplica damping independiente de FPS', () => {
    assert.equal(getContrastingTextColor('#FFFFFF'), '#000000');
    assert.equal(getContrastingTextColor('#111827'), '#FFFFFF');

    const customizer = new ShirtCustomizerState();
    assert.throws(() => customizer.setColor('red'), TypeError);
    assert.equal(customizer.setColor('#2563eb').color, '#2563EB');

    const toggled = customizer.toggleDecal('full');
    assert.equal(toggled.isFullTexture, true);

    // 2 pasos de 1/60s deben dar el mismo resultado que 1 paso de 2/60s (frame-rate independent)
    const twoSteps = damp(damp(0, 10, 5, 1 / 60), 10, 5, 1 / 60);
    const oneStep = damp(0, 10, 5, 2 / 60);
    assert.ok(Math.abs(twoSteps - oneStep) < 1e-12);
  });
});
