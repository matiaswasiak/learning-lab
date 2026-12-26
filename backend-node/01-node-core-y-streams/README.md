# 01 — Node.js Core, EventEmitter, Buffers y Streams

Consolida `fundamentos-nodejs`, `learning-node` y `node-course` utilizando APIs modernas de **Node.js 24** (`node:*` specifiers, `import.meta.dirname`, `node:fs/promises`, `stream/promises` y Web Streams).

## Índice de lecciones

1. [`lessons/01_modulos_entorno_y_fs.js`](./lessons/01_modulos_entorno_y_fs.js) — `node:os`, `node:path`, `import.meta.dirname`, `node:fs/promises` y escritura segura en directorios temporales con limpieza garantizada.
2. [`lessons/02_event_emitter_y_buffers.js`](./lessons/02_event_emitter_y_buffers.js) — `EventEmitter` (manejo de `error` y `once`), `Buffer` vs `Uint8Array`, `TextEncoder`/`TextDecoder`.
3. [`lessons/03_streams_y_pipeline.js`](./lessons/03_streams_y_pipeline.js) — `Readable`, `Transform`, `Writable`, `pipeline` de `node:stream/promises` con manejo automático de backpressure y errores, más `TransformStream` de Web Streams.

## Ejecución

```bash
node lessons/01_modulos_entorno_y_fs.js
node lessons/02_event_emitter_y_buffers.js
node lessons/03_streams_y_pipeline.js
node --test tests/01-node-core.test.js
```

## Referencias oficiales

* [File System (`node:fs/promises`)](https://nodejs.org/api/fs.html)
* [Events (`node:events`)](https://nodejs.org/api/events.html)
* [Streams & `stream/promises`](https://nodejs.org/api/stream.html)
