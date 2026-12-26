# 04 — Asincronismo Moderno (Event Loop, Promises, `async/await` y `fetch`)

Consolida `curso-asincronismo`, `asincronismo` y `curso-asincronismo-landing`, reemplazando `XMLHttpRequest` por `fetch()` nativo y `AbortSignal.timeout()`.

## Lecciones
* `lessons/01_event_loop_and_callbacks/01_event_loop_and_callbacks.js` — Call Stack, Microtasks vs Macrotasks.
* `lessons/02_promises_and_async/01_promises_combinators.js` — `Promise.all`, `allSettled`, `any` y `Promise.withResolvers()`.
* `lessons/02_promises_and_async/02_async_await_and_generators.js` — Generadores síncronos y `async function*` + `for await...of`.
* `lessons/03_http_and_fetch/01_fetch_and_timeouts.js` — `fetch()` con timeout real y patrón `retry()`.

## Ejecutar

```bash
cd javascript/04-asincronismo
node lessons/02_promises_and_async/01_promises_combinators.js
npm test
```
