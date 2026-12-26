/**
 * Lección 02.1 — Promises, combinadores (`all`, `allSettled`, `race`, `any`) y `Promise.withResolvers()`.
 *
 * Cuándo usar cada combinador:
 * - `Promise.all`:        falla rápido si cualquiera falla (ideal para tareas dependientes).
 * - `Promise.allSettled`: espera TODAS y devuelve `{ status: 'fulfilled' | 'rejected' }`.
 * - `Promise.race`:       resuelve/rechaza con la PRIMERA en terminar.
 * - `Promise.any`:        resuelve con la PRIMERA exitosa (solo rechaza con AggregateError si fallan todas).
 *
 * Documentación oficial (MDN):
 * - Promise:               https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
 * - Promise.withResolvers: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers
 */

const delay = (ms, value, shouldFail = false) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error(`Falló ${value}`));
      else resolve(value);
    }, ms);
  });

console.log("=== 1. Promise.all vs Promise.allSettled ===");
const allResult = await Promise.all([delay(10, "A"), delay(20, "B")]);
console.log("Promise.all:", allResult);

const settled = await Promise.allSettled([
  delay(10, "OK"),
  delay(15, "ERROR", true),
]);
console.log(
  "Promise.allSettled:",
  settled.map((r) => (r.status === "fulfilled" ? r.value : r.reason.message))
);

console.log("\n=== 2. Promise.any (primera exitosa) ===");
const fastestSuccess = await Promise.any([
  delay(5, "servidor-1", true),
  delay(20, "servidor-2"),
  delay(40, "servidor-3"),
]);
console.log("Promise.any:", fastestSuccess);

console.log("\n=== 3. Promise.withResolvers() (ES2024) ===");
const { promise, resolve } = Promise.withResolvers();
setTimeout(() => resolve("Resuelta desde afuera sin boilerplate!"), 10);
console.log("withResolvers:", await promise);
