/**
 * Lección 02.1 — ECMAScript moderno (ES6 → ES2025): `Set` methods, `Object.groupBy`, Iterator Helpers.
 *
 * Documentación oficial (MDN):
 * - Set methods (ES2025):   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set#set_composition
 * - Object.groupBy (ES2024): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy
 * - Iterator Helpers (ES2025): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator
 */

console.log("=== 1. Métodos nativos de Set (ES2025) ===");
const backend = new Set(["python", "node", "sql", "docker"]);
const frontend = new Set(["node", "react", "css", "typescript"]);

console.log("union:              ", [...backend.union(frontend)]);
console.log("intersection:       ", [...backend.intersection(frontend)]);
console.log("difference (B - F): ", [...backend.difference(frontend)]);
console.log("symmetricDifference:", [...backend.symmetricDifference(frontend)]);
console.log("isSubsetOf:         ", new Set(["python", "sql"]).isSubsetOf(backend));

console.log("\n=== 2. Object.groupBy() (ES2024) ===");
const tasks = [
  { title: "Estudiar Python", status: "done" },
  { title: "Migrar JS", status: "in_progress" },
  { title: "Aprender Docker", status: "todo" },
  { title: "Hacer tests", status: "done" },
];
const grouped = Object.groupBy(tasks, (t) => t.status);
console.log("Agrupadas por estado:", Object.keys(grouped), "| done:", grouped.done.length);

console.log("\n=== 3. Iterator Helpers perezosos (ES2025) ===");
// Procesa elementos uno a uno sin crear arrays intermedios
function* naturals() {
  let n = 1;
  while (true) yield n++;
}
const firstFiveEvenSquares = naturals()
  .filter((n) => n % 2 === 0)
  .map((n) => n * n)
  .take(5)
  .toArray();
console.log("Primeros 5 cuadrados pares (lazy):", firstFiveEvenSquares);
