/**
 * Lección 02.1 — Funciones modernas, parámetros por defecto, rest/spread y ESM.
 *
 * Documentación oficial (MDN):
 * - Funciones: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
 * - Módulos ESM: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
 */

// 1. Declaración clásica (tiene hoisting completo)
function greet(name, prefix = "Hola") {
  return `${prefix}, ${name}!`;
}

// 2. Arrow function (expresión concisa; hereda `this` léxico)
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// 3. Rest parameters (...args) + parámetros nombrados mediante objeto destructurado
function formatTotal({ subtotal, taxRate = 0.21, currency = "ARS" }) {
  const total = subtotal * (1 + taxRate);
  return `${currency} ${total.toFixed(2)}`;
}

function sumAll(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

console.log(greet("Matías"));
console.log("clamp(150, 0, 100):", clamp(150, 0, 100));
console.log("formatTotal:", formatTotal({ subtotal: 1000, currency: "USD" }));
console.log("sumAll(10, 20, 30, 40):", sumAll(10, 20, 30, 40));

// 4. Spread operator (copia superficial e inmutabilidad)
const base = [1, 2, 3];
const extended = [...base, 4, 5];
console.log("base:", base, "| extended:", extended);
