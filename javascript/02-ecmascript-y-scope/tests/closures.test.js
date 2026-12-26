import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  createMoneyBox,
  memoize,
} from "../lessons/01_scope_and_closures/02_closures_in_practice.js";

describe("Closures y ES2025", () => {
  it("mantiene estado encapsulado independiente por instancia de closure", () => {
    const a = createMoneyBox(10);
    const b = createMoneyBox();
    assert.equal(a.deposit(25), 35);
    assert.equal(b.deposit(5), 5);
    assert.equal(a.getBalance(), 35);
    assert.throws(() => a.deposit(0), RangeError);
  });

  it("memoize cachea resultados y evita recalcular", () => {
    let runs = 0;
    const double = memoize((n) => {
      runs += 1;
      return n * 2;
    });
    assert.equal(double(7), 14);
    assert.equal(double(7), 14);
    assert.equal(runs, 1);
  });
});
