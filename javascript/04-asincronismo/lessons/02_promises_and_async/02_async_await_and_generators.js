/**
 * Lección 02.2 — `async / await`, generadores (`function*`) y generadores asíncronos (`for await...of`).
 *
 * Documentación oficial (MDN):
 * - async function: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
 * - for await...of: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of
 */

function* idGenerator(prefix = "ID") {
  let n = 1;
  while (true) {
    yield `${prefix}-${n++}`;
  }
}

async function* fetchPages(totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    await new Promise((r) => setTimeout(r, 10));
    yield { page, items: [`item-${page}a`, `item-${page}b`] };
  }
}

console.log("=== 1. Generador síncrono ===");
const gen = idGenerator("USR");
console.log(gen.next().value, gen.next().value, gen.next().value);

console.log("\n=== 2. Generador asíncrono con `for await...of` ===");
for await (const batch of fetchPages(3)) {
  console.log(`  Página ${batch.page}:`, batch.items);
}
