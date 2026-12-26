/**
 * Lección 01 — Recursión con memoización, Ordenamiento (MergeSort / QuickSort) y BST.
 * Síntesis limpia de `FT-M1` (SoyHenry) en ESM moderno (Node.js 24).
 */

// Fibonacci con memoización: reduce complejidad de O(2^n) a O(n)
export function fibonacciMemo(n, cache = new Map([[0, 0n], [1, 1n]])) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('n debe ser un entero >= 0.');
  }
  if (cache.has(n)) return cache.get(n);
  const value = fibonacciMemo(n - 1, cache) + fibonacciMemo(n - 2, cache);
  cache.set(n, value);
  return value;
}

// Merge Sort — Estable, garantizado O(n log n) tiempo / O(n) espacio
export function mergeSort(items) {
  if (items.length <= 1) return [...items];
  const mid = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, mid));
  const right = mergeSort(items.slice(mid));

  const merged = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      merged.push(left[i++]);
    } else {
      merged.push(right[j++]);
    }
  }
  return merged.concat(left.slice(i), right.slice(j));
}

// Quick Sort funcional (inmutable, promedio O(n log n))
export function quickSort(items) {
  if (items.length <= 1) return [...items];
  const pivot = items[Math.floor(items.length / 2)];
  const less = [];
  const equal = [];
  const greater = [];
  for (const x of items) {
    if (x < pivot) less.push(x);
    else if (x > pivot) greater.push(x);
    else equal.push(x);
  }
  return [...quickSort(less), ...equal, ...quickSort(greater)];
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  console.log('Fibonacci(50):', fibonacciMemo(50).toString());
  console.log('MergeSort:', mergeSort([38, 27, 43, 3, 9, 82, 10]));
  console.log('QuickSort:', quickSort([38, 27, 43, 3, 9, 82, 10]));
}
