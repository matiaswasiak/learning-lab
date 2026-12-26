# 03 — Arquitectura en TypeScript, Inyección de Dependencias y Proyectos

Consolida los patrones de arquitectura estudiados en `typescript-intro` (clases, inyección de dependencias, adapters), `car-dealership` (CRUD modular, DTOs, seeding) y `pokedex` (Adapter HTTP, paginación, normalización).

## Contenido

* [`lessons/01_clases_di_y_adapters.ts`](./lessons/01_clases_di_y_adapters.ts) — Clases ES2025 compatibles con `erasableSyntaxOnly` (sin parameter properties), campos privados `#`, Inyección de Dependencias y patrón Adapter.
* [`projects/car-dealership/`](./projects/car-dealership/) — Servicio de concesionaria (`Brand` y `Car`) con validación de DTOs, seeding idempotente y errores de dominio (`NotFoundError`, `ConflictError`, `ValidationError`).
* [`projects/pokedex/`](./projects/pokedex/) — Servicio de Pokédex desacoplado de la red mediante `HttpAdapter` (`FetchHttpAdapter` + `MockHttpAdapter`), con paginación validada y caché en memoria.

## Ejecución

```bash
node lessons/01_clases_di_y_adapters.ts
node projects/car-dealership/demo.ts
node projects/pokedex/demo.ts
node --test tests/03-arquitectura.test.ts
```

## Referencias oficiales

* [TypeScript Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html)
* [TypeScript 5.0+ Standard Decorators (TC39 Stage 3)](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#decorators)
* [NestJS Architecture Overview (referencia del diseño modular)](https://docs.nestjs.com/providers)
