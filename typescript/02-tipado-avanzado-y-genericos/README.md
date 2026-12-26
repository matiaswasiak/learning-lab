# 02 — Tipado Avanzado, Genéricos y Tipos a Nivel de Tipo

Profundiza en genéricos, constraints (`extends`, `keyof`, `typeof`), Utility Types, Mapped Types, Conditional Types (`infer`) y Template Literal Types.

## Índice de lecciones

1. [`lessons/01_genericos_y_constraints.ts`](./lessons/01_genericos_y_constraints.ts) — Funciones genéricas, `keyof`, `extends`, `InMemoryRepository<T>` genérico y `groupByKey`.
2. [`lessons/02_utility_y_mapped_types.ts`](./lessons/02_utility_y_mapped_types.ts) — `Partial`, `Pick`, `Omit`, `Record`, `DeepReadonly<T>`, `EventMap` con Template Literal Types y `UnwrapPromise<T>` con `infer`.

## Ejecución

```bash
node lessons/01_genericos_y_constraints.ts
node lessons/02_utility_y_mapped_types.ts
node --test tests/02-tipado-avanzado.test.ts
```

## Referencias oficiales

* [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
* [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
* [Mapped Types & Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
