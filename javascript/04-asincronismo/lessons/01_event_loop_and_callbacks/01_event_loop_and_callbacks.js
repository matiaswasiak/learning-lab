/**
 * Lección 01.1 — Event Loop (Call Stack, Microtasks vs Macrotasks) y Callbacks.
 *
 * Orden de ejecución en JavaScript:
 * 1. Código síncrono (Call Stack).
 * 2. Cola de Microtasks (`Promise.then`, `queueMicrotask`) -> se vacía COMPLETA antes de macrotasks.
 * 3. Cola de Macrotasks (`setTimeout`, `setInterval`, I/O).
 *
 * Documentación oficial (MDN):
 * - Event Loop: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop
 */

const order = [];

order.push("1. Síncrono inicio");

setTimeout(() => {
  order.push("4. Macrotask (setTimeout 0ms)");
  console.log("Orden real de ejecución:", order);
}, 0);

Promise.resolve().then(() => {
  order.push("3. Microtask (Promise.then)");
});

order.push("2. Síncrono fin");
