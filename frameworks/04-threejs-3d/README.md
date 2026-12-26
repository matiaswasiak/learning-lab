# 04 — Three.js Moderno (`WebGPURenderer`, TSL y Personalizador 3D)

Consolida y moderniza `threejs` (personalizador 3D de remeras) hacia la arquitectura vigente de **Three.js ESM**: `WebGPURenderer` con fallback automático a WebGL 2, **TSL (Three Shader Language)** en lugar de GLSL crudo, interpolación independiente del framerate y liberación explícita de recursos GPU (`.dispose()`).

## Contenido

* [`lessons/01_webgpu_escena_y_disposal.js`](./lessons/01_webgpu_escena_y_disposal.js) — Patrón moderno de inicialización `WebGPURenderer` + `setAnimationLoop` y utilidad `disposeResourceTree()` para evitar fugas de memoria VRAM.
* [`projects/shirt-customizer/state.js`](./projects/shirt-customizer/state.js) — Lógica pura del personalizador 3D de remeras: validación de color hexadecimal, cálculo de contraste de luminancia WCAG para texto sobre la prenda, toggles de decal (`logo` / `full`), y damping exponencial independiente de FPS (`damp`).

## Verificación

```bash
node lessons/01_webgpu_escena_y_disposal.js
node --test tests/04-threejs.test.js
```

## Referencias oficiales

* [Three.js Documentation](https://threejs.org/docs/)
* [How to Dispose of Objects (GPU Memory Management)](https://threejs.org/docs/#manual/en/introduction/How-to-dispose-of-objects)
