/**
 * Lección 01.2 — Closures en la práctica (encapsulación, factories y memoización).
 *
 * Un **closure** ocurre cuando una función recuerda y accede a su ámbito léxico exterior
 * incluso después de que la función externa haya terminado de ejecutarse.
 *
 * Documentación oficial (MDN):
 * - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
 */

export function createMoneyBox(initialBalance = 0) {
  let savedCoins = initialBalance; // Estado privado inaccesible desde afuera

  return {
    deposit(amount) {
      if (amount <= 0) throw new RangeError("El depósito debe ser positivo.");
      savedCoins += amount;
      return savedCoins;
    },
    getBalance() {
      return savedCoins;
    },
  };
}

export function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("=== 1. Alcancía con estado privado (closure) ===");
  const matiasBox = createMoneyBox(100);
  const anaBox = createMoneyBox();
  console.log("Matías deposita 50 ->", matiasBox.deposit(50));
  console.log("Ana deposita 20    ->", anaBox.deposit(20));
  console.log("Balances independientes:", { matias: matiasBox.getBalance(), ana: anaBox.getBalance() });

  console.log("\n=== 2. Memoización con closure + Map ===");
  let calls = 0;
  const square = memoize((n) => {
    calls += 1;
    return n * n;
  });
  console.log("square(9) x3:", square(9), square(9), square(9), "| ejecuciones reales:", calls);
}
