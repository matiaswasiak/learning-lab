/**
 * Lección 01 — Three.js moderno (`three/webgpu`), `setAnimationLoop` y gestión de VRAM (`.dispose()`).
 *
 * Documentación oficial:
 * - https://threejs.org/docs/#manual/en/introduction/How-to-dispose-of-objects
 *
 * Patrón recomendado en navegador (ESM):
 *   import * as THREE from 'three';
 *   import { WebGPURenderer } from 'three/webgpu';
 *
 *   const renderer = new WebGPURenderer({ antialias: true }); // Fallback automático a WebGL 2
 *   renderer.setAnimationLoop(() => renderer.render(scene, camera));
 */

// Recorre un grafo de escena estilo Three.js y libera geometrías, materiales y texturas sin fugas GPU
export function disposeSceneGraph(root) {
  const stats = { geometries: 0, materials: 0, textures: 0 };
  const visited = new Set();

  function walk(node) {
    if (!node || visited.has(node)) return;
    visited.add(node);

    if (node.geometry && typeof node.geometry.dispose === 'function') {
      node.geometry.dispose();
      stats.geometries += 1;
    }

    const materials = Array.isArray(node.material)
      ? node.material
      : node.material
        ? [node.material]
        : [];

    for (const mat of materials) {
      for (const value of Object.values(mat)) {
        if (value && typeof value === 'object' && typeof value.dispose === 'function') {
          value.dispose();
          stats.textures += 1;
        }
      }
      if (typeof mat.dispose === 'function') {
        mat.dispose();
        stats.materials += 1;
      }
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        walk(child);
      }
    }
  }

  walk(root);
  return stats;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  const mockScene = {
    children: [
      {
        geometry: { dispose() {} },
        material: {
          map: { dispose() {} },
          dispose() {},
        },
      },
    ],
  };
  console.log('Recursos GPU liberados:', disposeSceneGraph(mockScene));
}
