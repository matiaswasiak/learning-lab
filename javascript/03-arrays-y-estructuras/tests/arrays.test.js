import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { buildFrequencyMap } from "../lessons/01_iteration_and_transform/02_filter_reduce_groupby.js";
import {
  replaceAt,
  sortNumbersAscending,
} from "../lessons/02_search_and_immutability/02_mutable_vs_immutable_es2023.js";

describe("Manipulación inmutable de arrays (ES2023+)", () => {
  it("buildFrequencyMap cuenta ocurrencias correctamente", () => {
    assert.deepEqual(buildFrequencyMap(["a", "b", "a", "c", "a"]), { a: 3, b: 1, c: 1 });
  });

  it("sortNumbersAscending ordena numéricamente sin mutar el original", () => {
    const raw = [10, 2, 35, 1];
    assert.deepEqual(sortNumbersAscending(raw), [1, 2, 10, 35]);
    assert.deepEqual(raw, [10, 2, 35, 1]);
  });

  it("replaceAt reemplaza por índice con .with() sin mutar el original", () => {
    const raw = ["squat", "bench", "deadlift"];
    assert.deepEqual(replaceAt(raw, 1, "pause bench"), ["squat", "pause bench", "deadlift"]);
    assert.deepEqual(raw, ["squat", "bench", "deadlift"]);
  });
});
