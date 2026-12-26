/**
 * Lección 01.2 — `filter()`, `reduce()`, histogramas y `Object.groupBy()`.
 *
 * Documentación oficial (MDN):
 * - filter():         https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
 * - reduce():         https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
 * - Object.groupBy(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy
 */

export function buildFrequencyMap(items) {
  return items.reduce((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, {});
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const orders = [
    { customer: "Matías", total: 120, delivered: true },
    { customer: "Ana", total: 80, delivered: false },
    { customer: "Matías", total: 200, delivered: true },
  ];

  console.log("=== 1. filter() + reduce() ===");
  const deliveredRevenue = orders
    .filter((o) => o.delivered)
    .reduce((sum, o) => sum + o.total, 0);
  console.log("Ingresos entregados:", deliveredRevenue);

  console.log("\n=== 2. Histograma con reduce() ===");
  const levels = ["low", "high", "low", "medium", "low", "high"];
  console.log("Frecuencias:", buildFrequencyMap(levels));

  console.log("\n=== 3. Agrupación moderna con Object.groupBy() ===");
  const byCustomer = Object.groupBy(orders, (o) => o.customer);
  console.log("Pedidos de Matías:", byCustomer.Matías.length, "| de Ana:", byCustomer.Ana.length);
}
