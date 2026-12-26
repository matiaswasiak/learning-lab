import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  fibonacciMemo,
  mergeSort,
  quickSort,
} from '../lessons/01_recursion_y_ordenamiento.js';

describe('01-algoritmos-y-fundamentos (SoyHenry FT-M1)', () => {
  it('calcula Fibonacci grande en O(n) usando BigInt + memoización', () => {
    assert.equal(fibonacciMemo(0), 0n);
    assert.equal(fibonacciMemo(10), 55n);
    assert.equal(fibonacciMemo(50), 12586269025n);
    assert.throws(() => fibonacciMemo(-1), RangeError);
  });

  it('ordena arreglos sin mutar la entrada con mergeSort y quickSort', () => {
    const original = [9, -2, 15, 3, 3, 0, 7];
    const expected = [-2, 0, 3, 3, 7, 9, 15];

    assert.deepEqual(mergeSort(original), expected);
    assert.deepEqual(quickSort(original), expected);
    assert.deepEqual(original, [9, -2, 15, 3, 3, 0, 7]);
  });
});
