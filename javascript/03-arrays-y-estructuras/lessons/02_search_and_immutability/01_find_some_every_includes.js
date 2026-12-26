/**
 * Lección 02.1 — Búsqueda y validación: `find`, `findLast`, `some`, `every`, `includes`, `at`, `join`/`split`.
 *
 * Documentación oficial (MDN):
 * - Array methods: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
 */

const products = [
  { id: 1, name: "Cinturón", price: 120, inStock: true },
  { id: 2, name: "Rodilleras", price: 85, inStock: true },
  { id: 3, name: "Straps", price: 25, inStock: false },
];

console.log("=== 1. Búsqueda y cuantificadores ===");
console.log("find (id=2):          ", products.find((p) => p.id === 2)?.name);
console.log("findLast (inStock):   ", products.findLast((p) => p.inStock)?.name);
console.log("some (sin stock?):    ", products.some((p) => !p.inStock));
console.log("every (precio > 10?): ", products.every((p) => p.price > 10));
console.log("includes ('Straps'):  ", products.map((p) => p.name).includes("Straps"));

console.log("\n=== 2. Acceso por índice negativo con .at() ===");
console.log("Último producto:", products.at(-1)?.name);

console.log("\n=== 3. split() + join() para slugs ===");
const title = "Curso de Manipulación de Arrays";
const slug = title.toLowerCase().split(" ").join("-");
console.log("Slug:", slug);
