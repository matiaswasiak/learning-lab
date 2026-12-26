# Track Frameworks Modernos (React 19, Next.js App Router, React Native & Three.js)

Consolidación y modernización de 23 repositorios de frameworks (`01-primeros-pasos`..`14-mas-hooks`, `curso-react-practico`, `curso-react-vite-tailwindCSS`, `react-basicos`, `react-ejercicios`, `citas-react`, `next-initial-demo`, `curso-nextjs`, `RNCourse`, `RNGame`, `threejs`) en **4 módulos con arquitectura limpia**.

> **Arquitectura desacoplada:** cada módulo separa la **lógica pura de dominio/estado** (100% ejecutable y testeable en Node.js 24 con `node:test`) de los componentes de interfaz modernos (React 19, Next.js App Router, React Native New Architecture y Three.js `WebGPURenderer`).

## Cursos del track

| # | Módulo | Temas clave | Proyectos incluidos | Tests |
|---|---|---|---|---|
| 01 | [`01-react-19`](./01-react-19/README.md) | Hooks completos (`useState` → `useReducer` → `useContext` → custom hooks) + React 19 (`useActionState`, `useOptimistic`, `use`) | **Citas Veterinaria** + **Shop Cart (Vite/Tailwind)** | `node --test` |
| 02 | [`02-nextjs-app-router`](./02-nextjs-app-router/README.md) | Migración Pages Router → App Router, React Server Components (RSC), `'use client'`, Server Actions (`'use server'`) y revalidación | **Catálogo de Productos RSC** | `node --test` |
| 03 | [`03-react-native-expo`](./03-react-native-expo/README.md) | New Architecture obligatoria (Fabric, TurboModules, JSI, Bridgeless), Expo SDK, `FlatList`, `Pressable` | **Guess Number Game** (búsqueda binaria) + **Goal Tracker** | `node --test` |
| 04 | [`04-threejs-3d`](./04-threejs-3d/README.md) | ESM `three/webgpu`, `WebGPURenderer` (fallback WebGL 2), TSL, `InstancedMesh`, interpolación frame-independent y `.dispose()` | **Personalizador 3D de Remeras** | `node --test` |

## Comandos del track

```bash
cd frameworks
node --test "*/tests/*.test.js"
```

## Referencias oficiales

* [React 19 Documentation (`react.dev`)](https://react.dev/)
* [Next.js App Router Documentation](https://nextjs.org/docs/app)
* [React Native New Architecture](https://reactnative.dev/docs/architecture/overview)
* [Three.js Official Documentation](https://threejs.org/docs/)
