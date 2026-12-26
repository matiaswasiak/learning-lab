# 02 — HTTP Nativo, Seguridad de Servidor y Arquitectura REST por Capas

Consolida `node-web` (`learning-node`) y `curso-nodejs-mongodb` en una implementación moderna con `node:http` (Node.js 24), protección contra payloads excesivos (`413`), timeouts y arquitectura por capas (`router -> controller -> store`).

## Contenido

* [`lessons/01_http_server_y_limites.js`](./lessons/01_http_server_y_limites.js) — Helpers seguros para leer cuerpos JSON en streaming con límite de bytes (`413 Payload Too Large`), `headersTimeout`, `requestTimeout`, `clientError` y cabeceras de seguridad básicas.
* [`projects/chat-api/`](./projects/chat-api/) — Refactorización moderna de la API de Chat (`users`, `chats`, `messages`) con separación estricta de responsabilidades:
  * `network/response.js`: formato uniforme de respuestas JSON (`{ data, error }`).
  * `store.js`: repositorio en memoria con la misma interfaz asíncrona que un store de MongoDB/Mongoose (`create`, `list`, `update`, `remove`).
  * `controller.js`: reglas de negocio y validación de referencias.
  * `app.js`: factory `createChatServer()` testeable sobre puerto efímero `0`.

## Equivalencia con Express 5 + MongoDB/Mongoose

| Capa en `chat-api` | Equivalente en producción (Express 5 + MongoDB) |
|---|---|
| `readJsonBody(req, maxBytes)` | `express.json({ limit: '100kb' })` |
| `app.js` routing + `sendJson` | `express.Router()` + middleware central de errores |
| `store.js` (`InMemoryChatStore`) | Modelos Mongoose (`User`, `Chat`, `Message`) con `.populate()` e índices |

## Ejecución

```bash
node lessons/01_http_server_y_limites.js
node --test tests/02-http-rest.test.js
```

## Referencias oficiales

* [Node.js `node:http` Documentation](https://nodejs.org/api/http.html)
* [Express 5 Documentation](https://expressjs.com/)
* [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/)
