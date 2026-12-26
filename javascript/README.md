# Track JavaScript Moderno (ES2025+ / Node.js 24)

Consolidación y modernización de 19 repositorios de cursos de JavaScript en **6 módulos progresivos** usando **ESM nativo**, sintaxis **ES2023–ES2025** y el runner oficial **`node:test`** (cero dependencias externas).

## Cursos del track

| # | Módulo | Temas clave | Tests |
|---|---|---|---|
| 01 | [`01-fundamentos`](./01-fundamentos/README.md) | `const`/`let`, tipos, coerción, `??`, `?.`, ESM + Proyecto **Estadísticas Salariales y Descuentos** | `node --test` |
| 02 | [`02-ecmascript-y-scope`](./02-ecmascript-y-scope/README.md) | Scope léxico, hoisting, TDZ, closures, ES6→ES2025 (`Set` methods, `Object.groupBy`, Iterator Helpers) | `node --test` |
| 03 | [`03-arrays-y-estructuras`](./03-arrays-y-estructuras/README.md) | `map`, `filter`, `reduce`, `flatMap`, métodos inmutables ES2023 (`toSorted`, `toReversed`, `toSpliced`, `with`, `at`) | `node --test` |
| 04 | [`04-asincronismo`](./04-asincronismo/README.md) | Event Loop, Microtasks, Promises (`all`/`allSettled`/`race`/`any`/`withResolvers`), `async/await`, `fetch` + `AbortSignal.timeout()` | `node --test` |
| 05 | [`05-poo`](./05-poo/README.md) | Prototipos, `class`, campos privados `#`, herencia/composición, `Object.defineProperty`, `freeze`/`seal`, `structuredClone()` | `node --test` |
| 06 | [`06-testing`](./06-testing/README.md) | Testing moderno con `node:test`, `node:assert/strict`, mocks, pruebas async y equivalencias con Jest | `node --test` |

## Correr todos los tests del track

```bash
cd javascript
node --test "*/tests/*.test.js"
```
