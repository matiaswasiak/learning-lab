# 01 — React 19: Hooks, Actions y Arquitectura de Estado

Consolida los 13 repositorios progresivos de hooks (`01-primeros-pasos` a `14-mas-hooks`), `react-basicos`, `react-ejercicios`, `citas-react` y `curso-react-vite-tailwindCSS` bajo las prácticas vigentes de **React 19** (`react.dev`, sin Create React App).

## Mapa de hooks (de fundamentos a React 19)

| Categoría | Hooks | Cuándo usarlos |
|---|---|---|
| Estado local y complejo | `useState`, `useReducer` | Estado simple o máquinas de estado con múltiples transiciones |
| Sincronización externa | `useEffect`, `useRef`, `useId` | Suscripciones a APIs externas, DOM refs, IDs accesibles |
| Árbol y rendimiento | `useContext`, `useMemo`, `useCallback` | Inyección de dependencias (con React Compiler la memoización manual es excepcional) |
| **React 19 (Actions & Resources)** | `useActionState`, `useOptimistic`, `use()` | Formularios async con estado pending, UI optimista y lectura de Promises/Context con `<Suspense>` |

## Contenido

* [`lessons/01_hooks_y_react19_patrones.jsx`](./lessons/01_hooks_y_react19_patrones.jsx) — Ejemplos de referencia comentados con `useActionState`, `useOptimistic`, `use(promise)` y `<Suspense>`.
* [`projects/citas-veterinaria/store.js`](./projects/citas-veterinaria/store.js) — Reducer puro + validación del gestor de citas (`citas-react`).
* [`projects/shop-cart/store.js`](./projects/shop-cart/store.js) — Reducer puro del e-commerce (`curso-react-vite-tailwindCSS`): carrito, filtros por categoría/título y checkout con historial de órdenes.

## Verificación

```bash
node --test tests/01-react.test.js
```

## Referencias oficiales

* [React `useActionState`](https://react.dev/reference/react/useActionState)
* [React `useOptimistic`](https://react.dev/reference/react/useOptimistic)
* [React `use`](https://react.dev/reference/react/use)
