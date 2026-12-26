import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  applyCoupon,
  calculateDiscountedPrice,
  companyMedianByYear,
  mean,
  median,
  mode,
  projectNextSalary,
} from "../projects/salary-analytics/stats.js";

describe("Proyecto Salary Analytics (taller-javascript-math modernizado)", () => {
  it("calcula descuentos y cupones validando rangos", () => {
    assert.equal(calculateDiscountedPrice(200, 15), 170);
    assert.equal(applyCoupon(1000, "  dev20 ", { DEV20: 20 }), 800);
    assert.throws(() => calculateDiscountedPrice(100, 150), RangeError);
    assert.throws(() => applyCoupon(100, "INVALIDO", { DEV20: 20 }), /Cupón inválido/);
  });

  it("calcula media, mediana (sin mutar el array) y moda", () => {
    const sample = [500, 100, 200, 200];
    assert.equal(mean(sample), 250);
    assert.equal(median(sample), 200);
    assert.equal(mode(sample), 200);
    assert.deepEqual(sample, [500, 100, 200, 200]); // inmutable
  });

  it("proyecta el próximo salario por mediana de crecimiento", () => {
    // +10% y +10% -> próximo año debería ser ~1331
    assert.equal(projectNextSalary([1000, 1100, 1210]), 1331);
  });

  it("agrupa salarios por empresa y año con Object.groupBy", () => {
    const records = [
      { person: "Ana", company: "Acme", year: 2024, salary: 1000 },
      { person: "Luis", company: "Acme", year: 2024, salary: 2000 },
      { person: "Sofía", company: "Acme", year: 2025, salary: 2500 },
      { person: "Juan", company: "Other", year: 2024, salary: 9000 },
    ];
    assert.deepEqual(companyMedianByYear(records, "Acme"), {
      2024: 1500,
      2025: 2500,
    });
  });
});
