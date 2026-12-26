/**
 * Lección 02.2 — Métodos mutables vs Inmutables modernos (ES2023+) y `structuredClone()`.
 *
 * Antes en JS, `.sort()`, `.reverse()` y `.splice()` mutaban el array original silenciosamente.
 * Desde ES2023 existen sus equivalentes inmutables que devuelven una copia nueva:
 * - `sort()`    -> `toSorted()`
 * - `reverse()` -> `toReversed()`
 * - `splice()`  -> `toSpliced()`
 * - `arr[i]=v`  -> `with(i, v)`
 *
 * Documentación oficial (MDN):
 * - Copying methods: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#copying_methods_and_mutating_methods
 * - structuredClone: https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone
 */

export function sortNumbersAscending(numbers) {
  // Nota: sin comparador `(a, b) => a - b`, JS ordena alfabéticamente (`10` antes que `2`!)
  return numbers.toSorted((a, b) => a - b);
}

export function replaceAt(items, index, newValue) {
  return items.with(index, newValue);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const scores = [10, 2, 35, 1, 20];

  console.log("=== 1. Métodos inmutables ES2023 ===");
  console.log("Original:      ", scores);
  console.log("toSorted():    ", sortNumbersAscending(scores));
  console.log("toReversed():  ", scores.toReversed());
  console.log("toSpliced(1,2):", scores.toSpliced(1, 2, 99));
  console.log("with(0, 500):  ", replaceAt(scores, 0, 500));
  console.log("Original sigue intacto:", scores);

  console.log("\n=== 2. Copia profunda nativa con structuredClone() ===");
  const state = { user: "Matías", lifts: { squat: 185 }, createdAt: new Date("2026-01-01") };
  const cloned = structuredClone(state);
  cloned.lifts.squat = 200;
  console.log("Original squat:", state.lifts.squat, "| Clon squat:", cloned.lifts.squat);
  console.log("Preserva tipo Date:", cloned.createdAt instanceof Date);
}
