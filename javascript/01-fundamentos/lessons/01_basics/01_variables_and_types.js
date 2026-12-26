/**
 * Lección 01.1 — Variables (`const` / `let`), tipos primitivos, coerción e igualdad estricta.
 *
 * Buenas prácticas modernas (MDN):
 * - Usá `const` por defecto; solo `let` cuando necesites reasignar. Evitá `var`.
 * - Usá siempre igualdad estricta (`===` y `!==`) para evitar coerción implícita.
 *
 * Documentación oficial (MDN):
 * - Gramática y tipos: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types
 * - Igualdad estricta: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness
 */

console.log("=== 1. Tipos primitivos (7 en JavaScript) ===");
const str = "JavaScript";
const num = 42;
const big = 9_007_199_254_740_993n; // BigInt para enteros mayores a Number.MAX_SAFE_INTEGER
const bool = true;
const undef = undefined;
const empty = null; // Nota histórica: `typeof null === "object"`
const sym = Symbol("id");

for (const [label, val] of [
  ["string", str],
  ["number", num],
  ["bigint", big],
  ["boolean", bool],
  ["undefined", undef],
  ["null", empty],
  ["symbol", sym],
]) {
  console.log(`  ${label.padEnd(10)} -> typeof = ${typeof val}`);
}

console.log("\n=== 2. Coerción implícita vs conversión explícita ===");
console.log("  '5' + 2  =", "5" + 2, "(concatena como string)");
console.log("  '5' - 2  =", "5" - 2, "(convierte a número)");
console.log("  Number('42') =", Number("42"), "| Number.isNaN(Number('abc')) =", Number.isNaN(Number("abc")));

console.log("\n=== 3. Igualdad estricta (===) vs débil (==) ===");
console.log("  0 == false  ->", 0 == false, "| 0 === false  ->", 0 === false);
console.log("  '' == 0     ->", "" == 0, "| '' === 0     ->", "" === 0);
console.log("  Object.is(NaN, NaN) ->", Object.is(NaN, NaN));

console.log("\n=== 4. Valores falsy ===");
// Únicos falsy en JS: false, 0, -0, 0n, "", null, undefined, NaN
for (const sample of [false, 0, "", null, undefined, NaN, "0", [], {}]) {
  console.log(`  Boolean(${String(sample).padEnd(9)}) -> ${Boolean(sample)}`);
}
