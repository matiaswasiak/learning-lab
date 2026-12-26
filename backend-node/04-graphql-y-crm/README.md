# 04 — GraphQL, DataLoader (N+1) y Proyecto CRM GraphQL

Consolida y moderniza `graphql-server` y `CRMGraphQL` explicando Schema-first SDL, Queries, Mutations, Contexto autenticado, el problema **N+1** y su solución con el patrón **DataLoader** — todo ejecutable con **cero dependencias externas** y comparable 1:1 con Apollo Server 4 / GraphQL Yoga.

## Contenido

* [`lessons/01_sdl_resolvers_y_dataloader.js`](./lessons/01_sdl_resolvers_y_dataloader.js) — Implementación del patrón **DataLoader** (`queueMicrotask` batching + caché por request) que agrupa N lecturas concurrentes en 1 sola consulta por lote.
* [`projects/crm-graphql/schema.graphql`](./projects/crm-graphql/schema.graphql) — Esquema SDL completo del dominio CRM (`Usuario`, `Producto`, `Cliente`, `Pedido`, `Query`, `Mutation`).
* [`projects/crm-graphql/engine.js`](./projects/crm-graphql/engine.js) — Ejecutor GraphQL minimalista (soporta `query`, `mutation`, variables, proyección de campos, `context` y formato oficial `{ data, errors }`).
* [`projects/crm-graphql/resolvers.js`](./projects/crm-graphql/resolvers.js) — Resolvers de negocio del CRM: catálogo de productos con stock, clientes aislados por vendedor autenticado, y creación de pedidos con validación/descuento atómico de stock.
* [`projects/crm-graphql/server.js`](./projects/crm-graphql/server.js) — Endpoint HTTP `POST /graphql` con autenticación por Bearer token y DataLoader por request.

## Ejecución

```bash
node lessons/01_sdl_resolvers_y_dataloader.js
node --test tests/04-graphql.test.js
```

## Referencias oficiales

* [GraphQL Official Learn Guide](https://graphql.org/learn/)
* [GraphQL Specification](https://spec.graphql.org/)
* [DataLoader Pattern (Batching & Caching)](https://github.com/graphql/dataloader)
