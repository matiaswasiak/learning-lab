# Track TypeScript Moderno (TypeScript 6.0 + Node.js 24)

Consolidación y modernización de 4 repositorios de estudio (`typeScript`, `typescript-intro`, `car-dealership`, `pokedex`) en **3 módulos progresivos** alineados con **TypeScript 6.0** y **Node.js 24 LTS (native type stripping)**.

> **Enfoque moderno (2026):** todo el código cumple `strict: true`, `erasableSyntaxOnly: true` y `verbatimModuleSyntax: true`. Eso significa que **se ejecuta directamente con `node archivo.ts`** sin paso de compilación y **se valida estáticamente con `tsc --noEmit`** sin instalar dependencias externas.

## Cursos del track

| # | Módulo | Temas clave | Proyectos / Práctica | Tests |
|---|---|---|---|---|
| 01 | [`01-fundamentos`](./01-fundamentos/README.md) | Primitivos, `unknown` vs `any`, `never` exhaustivo, `as const`, `satisfies`, `interface` vs `type`, uniones discriminadas (`Result<T, E>`) | Validación y dominio tipado sin `enum` legado | `node --test` |
| 02 | [`02-tipado-avanzado-y-genericos`](./02-tipado-avanzado-y-genericos/README.md) | Genéricos, `extends`, `keyof`/`typeof`, Utility Types, Mapped Types, Conditional Types (`infer`), Template Literal Types | `InMemoryRepository<T>` + utilidades genéricas | `node --test` |
| 03 | [`03-arquitectura-y-proyectos`](./03-arquitectura-y-proyectos/README.md) | Clases ES/TS con `#private`, Inyección de Dependencias, patrón Adapter (`HttpAdapter`), DTOs, errores de dominio | **Car Dealership API** (dominio) + **Pokédex Service** (Adapter + paginación + caché) | `node --test` |

## Comandos del track

```bash
cd typescript

# 1. Validación estática estricta con TypeScript 6.0
tsc --noEmit

# 2. Ejecutar toda la suite de tests nativamente con Node.js 24
node --test "*/tests/*.test.ts"

# 3. Ejecutar cualquier lección o demo directamente
node 01-fundamentos/lessons/01_tipos_basicos_y_narrowing.ts
node 03-arquitectura-y-proyectos/projects/car-dealership/demo.ts
node 03-arquitectura-y-proyectos/projects/pokedex/demo.ts
```

## Referencias oficiales

* [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
* [TypeScript TSConfig Reference (`erasableSyntaxOnly`, `verbatimModuleSyntax`)](https://www.typescriptlang.org/tsconfig/)
* [Node.js 24 TypeScript Native Type Stripping](https://nodejs.org/api/typescript.html)
