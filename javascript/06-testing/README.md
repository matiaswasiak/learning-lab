# 06 — Testing Moderno en JavaScript (`node:test` + `node:assert/strict`)

Modernización de `jest-primeros-pasos` usando el **runner de tests integrado en Node.js** (cero dependencias externas).

## Equivalencias rápidas: Jest vs `node:test`

| Concepto | Jest | `node:test` (nativo Node 22/24) |
|---|---|---|
| Agrupar y definir tests | `describe` / `test` / `it` | `import { describe, it } from "node:test"` |
| Igualdad estricta | `expect(a).toBe(b)` | `assert.equal(a, b)` |
| Igualdad profunda | `expect(a).toEqual(b)` | `assert.deepEqual(a, b)` |
| Excepción síncrona | `expect(fn).toThrow(TypeError)` | `assert.throws(fn, TypeError)` |
| Promesa rechazada | `await expect(p).rejects.toThrow()` | `await assert.rejects(p)` |
| Mock de función | `jest.fn()` | `mock.fn()` |

## Ejecutar

```bash
cd javascript/06-testing
npm test
```
