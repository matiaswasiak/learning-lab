/** Utilidades de strings para practicar pruebas unitarias (modernización de `jest-primeros-pasos`). */

export function reverseString(text) {
  if (typeof text !== "string") {
    throw new TypeError("Se esperaba un string.");
  }
  return [...text].reverse().join("");
}

export function isPalindrome(text) {
  const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  return normalized.length > 0 && normalized === reverseString(normalized);
}

export function pickRandomCity(cities, rng = Math.random) {
  if (!cities.length) {
    throw new RangeError("La lista de ciudades no puede estar vacía.");
  }
  const index = Math.floor(rng() * cities.length);
  return cities[index];
}
