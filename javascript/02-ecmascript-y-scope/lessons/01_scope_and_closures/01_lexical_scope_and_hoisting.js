/**
 * Lección 01.1 — Scope léxico, Block Scope, Hoisting y Temporal Dead Zone (TDZ).
 *
 * Reglas clave:
 * - `const` y `let` tienen **block scope** (`{ ... }`) y viven en la TDZ hasta su inicialización.
 * - `var` tiene function scope y se eleva inicializada como `undefined` (fuente clásica de bugs).
 *
 * Documentación oficial (MDN):
 * - Closures & Scope: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
 * - let / TDZ:        https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz
 */

const globalVar = "soy global al módulo ESM";

function demonstrateScopes() {
  const functionScoped = "visible en toda la función";

  if (true) {
    const blockScoped = "solo visible dentro de este if";
    console.log("Dentro del bloque:", { globalVar, functionScoped, blockScoped });
  }

  // `blockScoped` ya no existe aquí fuera
  console.log("Fuera del bloque: functionScoped =", functionScoped);
}

demonstrateScopes();

console.log("\n=== Hoisting de funciones vs TDZ en const/let ===");
console.log("Llamada antes de declarar ->", hoistedFn());

function hoistedFn() {
  return "¡Las function declarations se elevan completas!";
}

try {
  // Referenciar una `let`/`const` antes de su declaración lanza ReferenceError (TDZ)
  (() => {
    // eslint-disable-next-line no-use-before-define
    console.log(inTdz);
    const inTdz = 42;
    return inTdz;
  })();
} catch (error) {
  console.log(`TDZ capturada -> ${error.name}: ${error.message}`);
}
