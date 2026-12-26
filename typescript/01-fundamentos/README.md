# 01 — Fundamentos de TypeScript Moderno

Consolida los conceptos fundamentales de `typeScript` y `typescript-intro` actualizados a **TypeScript 6.0** y **Node.js 24**.

## Índice de lecciones

1. [`lessons/01_tipos_basicos_y_narrowing.ts`](./lessons/01_tipos_basicos_y_narrowing.ts) — Primitivos, `unknown` vs `any`, `never` exhaustivo, tuplas `readonly`, objetos `as const` en lugar de `enum` y operador `satisfies`.
2. [`lessons/02_interfaces_types_y_uniones.ts`](./lessons/02_interfaces_types_y_uniones.ts) — `interface` vs `type`, uniones discriminadas (`Result<T, E>`), narrowing con type guards y tipos inmutables.

## Ejecución

```bash
node lessons/01_tipos_basicos_y_narrowing.ts
node lessons/02_interfaces_types_y_uniones.ts
node --test tests/01-fundamentos.test.ts
```

## Referencias oficiales

* [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
* [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
* [The `satisfies` Operator](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator)
