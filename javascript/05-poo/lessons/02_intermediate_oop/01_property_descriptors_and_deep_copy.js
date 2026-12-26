/**
 * Lección 02.1 — Property Descriptors, `Object.freeze` / `Object.seal`, `deepFreeze` y `structuredClone`.
 *
 * Consolida `curso-intermedio-js-poo`:
 * - `Object.defineProperty`: control fino sobre `writable`, `enumerable`, `configurable`.
 * - `Object.seal`: impide agregar/borrar propiedades (permite editar existentes).
 * - `Object.freeze`: inmutabilidad superficial (requiere recursión para objetos anidados).
 * - `structuredClone()`: copia profunda nativa del estándar (reemplaza el hack `JSON.parse(JSON.stringify)`).
 *
 * Documentación oficial (MDN):
 * - Object.defineProperty: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty
 * - Object.freeze:         https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze
 */

export function deepFreeze(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  for (const key of Reflect.ownKeys(obj)) {
    deepFreeze(obj[key]);
  }
  return Object.freeze(obj);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("=== 1. Object.defineProperty ===");
  const config = {};
  Object.defineProperty(config, "API_VERSION", {
    value: "v2",
    writable: false,
    enumerable: true,
    configurable: false,
  });
  Object.defineProperty(config, "_internalId", {
    value: 999,
    enumerable: false, // Oculto en Object.keys() y JSON.stringify()
  });
  console.log("Object.keys(config):", Object.keys(config));
  console.log("Descriptor API_VERSION:", Object.getOwnPropertyDescriptor(config, "API_VERSION"));

  console.log("\n=== 2. deepFreeze() vs Object.freeze() superficial ===");
  const settings = deepFreeze({ theme: "dark", flags: { beta: true } });
  console.log("¿settings.flags congelado?:", Object.isFrozen(settings.flags));

  console.log("\n=== 3. structuredClone() para deep copy sin hacks ===");
  const original = { name: "Curso POO", topics: ["prototipos", "descriptors"], date: new Date() };
  const clone = structuredClone(original);
  clone.topics.push("structuredClone");
  console.log("original.topics:", original.topics);
  console.log("clone.topics:   ", clone.topics);
}
