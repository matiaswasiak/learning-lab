/**
 * Lección 01.2 — Operadores modernos (`??`, `?.`, destructuring) y control de flujo.
 *
 * Diferencia clave:
 * - `||` toma el fallback ante CUALQUIER valor falsy (`0`, `""`, `false`).
 * - `??` (Nullish Coalescing) solo toma el fallback ante `null` o `undefined`.
 *
 * Documentación oficial (MDN):
 * - Nullish coalescing (??): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing
 * - Optional chaining (?.):  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining
 */

console.log("=== 1. Nullish coalescing (??) vs OR (||) ===");
const score = 0;
console.log("  score || 10 ->", score || 10, "(trampa: 0 es falsy!)");
console.log("  score ?? 10 ->", score ?? 10, "(respeta el 0)");
console.log("  null ?? 10  ->", null ?? 10);

console.log("\n=== 2. Optional chaining (?.) ===");
const user = { name: "Matías", profile: { city: "Oberá" } };
console.log("  user.profile?.city     ->", user.profile?.city);
console.log("  user.billing?.plan     ->", user.billing?.plan ?? "free");

console.log("\n=== 3. Destructuring de objetos y arrays ===");
const { name, profile: { city } } = user;
const [first, second, ...rest] = ["Squat", "Bench", "Deadlift", "OHP"];
console.log(`  ${name} de ${city} | lifts: ${first}, ${second}, otros=${rest.join(", ")}`);

console.log("\n=== 4. Bucles modernos: for...of (valores) y Object.entries() ===");
const stats = { squat: 185, bench: 120, deadlift: 220 };
for (const [lift, kg] of Object.entries(stats)) {
  console.log(`  ${lift}: ${kg} kg`);
}
