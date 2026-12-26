/**
 * Lección 01.1 — Transformaciones de arrays: `forEach`, `map`, `flat`, `flatMap`.
 *
 * Regla clave de inmutabilidad en `map` con objetos:
 * Nunca hagas `item.tax = ...; return item;` porque mutás los objetos del array original.
 * Devolvé siempre un objeto nuevo: `({ ...item, tax: ... })`.
 *
 * Documentación oficial (MDN):
 * - Array.prototype.map():     https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
 * - Array.prototype.flatMap(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap
 */

const orders = [
  { customer: "Matías", total: 100, delivered: true, tags: ["powerlifting", "tech"] },
  { customer: "Ana", total: 250, delivered: false, tags: ["tech", "books"] },
  { customer: "Luis", total: 80, delivered: true, tags: ["fitness"] },
];

console.log("=== 1. map() inmutable sobre objetos (sin mutar `orders`) ===");
const ordersWithTax = orders.map((order) => ({
  ...order,
  tax: Number((order.total * 0.21).toFixed(2)),
}));
console.log("Con impuestos:", ordersWithTax.map((o) => `${o.customer}: $${o.total} + $${o.tax}`));
console.log("Original sin campo `tax`:", "tax" in orders[0]); // false

console.log("\n=== 2. flat() y flatMap() ===");
const nested = [1, [2, 3], [4, [5, 6]]];
console.log("flat(Infinity):", nested.flat(Infinity));

const uniqueTags = [...new Set(orders.flatMap((order) => order.tags))];
console.log("Tags únicos con flatMap + Set:", uniqueTags);
