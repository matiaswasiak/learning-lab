# Track Backend Node.js (Node.js 24 LTS / ESM Nativo)

Consolidación y modernización de 7 repositorios de backend (`fundamentos-nodejs`, `learning-node`, `node-course`, `curso-nodejs-mongodb`, `platzi-autenticacion`, `graphql-server`, `CRMGraphQL`) en **4 módulos progresivos** construidos con módulos estándar `node:*`, **cero dependencias externas obligatorias** y pruebas de integración reales sobre puertos efímeros locales.

## Cursos del track

| # | Módulo | Temas clave | Proyectos incluidos | Tests |
|---|---|---|---|---|
| 01 | [`01-node-core-y-streams`](./01-node-core-y-streams/README.md) | `node:fs/promises`, `import.meta.dirname`, `EventEmitter`, `Buffer`/`Uint8Array`, `stream/promises` (`pipeline`), backpressure y Web Streams | Procesador de logs en streaming | `node --test` |
| 02 | [`02-http-y-arquitectura-rest`](./02-http-y-arquitectura-rest/README.md) | `node:http`, límites de payload (`413`), timeouts contra Slowloris, `clientError`, arquitectura por capas (`router -> controller -> store`) | **Chat API** (Usuarios, Chats y Mensajes) | `node --test` |
| 03 | [`03-autenticacion-y-seguridad`](./03-autenticacion-y-seguridad/README.md) | Hashing `scrypt` + `timingSafeEqual`, JWT HS256 (RFC 7519), prevención de `alg: none`, rotación de refresh tokens, RBAC y rate limiting | **Auth Service** (Register, Login, Refresh, RBAC) | `node --test` |
| 04 | [`04-graphql-y-crm`](./04-graphql-y-crm/README.md) | Schema-first SDL, Queries, Mutations, Variables, Contexto autenticado, problema N+1 y patrón **DataLoader** | **CRM GraphQL** (Usuarios, Productos, Clientes, Pedidos) | `node --test` |

## Comandos del track

```bash
cd backend-node
node --test "*/tests/*.test.js"
```

## Referencias oficiales

* [Node.js 24 API Documentation](https://nodejs.org/docs/latest-v24.x/api/)
* [OWASP API Security Top 10](https://owasp.org/API-Security/)
* [GraphQL Specification](https://spec.graphql.org/)
