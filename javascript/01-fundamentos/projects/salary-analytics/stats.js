/**
 * Proyecto 1 (JS): Estadísticas salariales y calculadora de descuentos.
 * Modernización de `taller-javascript-math` usando ES2023+ (`toSorted`, `Object.groupBy`).
 */

export function calculateDiscountedPrice(price, discountPercent) {
  if (typeof price !== "number" || price < 0) {
    throw new RangeError("El precio debe ser un número mayor o igual a 0.");
  }
  if (typeof discountPercent !== "number" || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("El descuento debe estar entre 0 y 100.");
  }
  return Number(((price * (100 - discountPercent)) / 100).toFixed(2));
}

export function applyCoupon(price, couponCode, coupons) {
  const normalized = String(couponCode ?? "").trim().toUpperCase();
  const discount = coupons[normalized];
  if (discount === undefined) {
    throw new Error(`Cupón inválido: ${couponCode}`);
  }
  return calculateDiscountedPrice(price, discount);
}

export function mean(values) {
  if (!values.length) {
    throw new RangeError("La lista no puede estar vacía.");
  }
  const sum = values.reduce((acc, n) => acc + n, 0);
  return Number((sum / values.length).toFixed(2));
}

export function median(values) {
  if (!values.length) {
    throw new RangeError("La lista no puede estar vacía.");
  }
  const sorted = values.toSorted((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2));
}

export function mode(values) {
  if (!values.length) {
    throw new RangeError("La lista no puede estar vacía.");
  }
  const counts = new Map();
  for (const val of values) {
    counts.set(val, (counts.get(val) ?? 0) + 1);
  }
  let bestValue = values[0];
  let bestCount = 0;
  for (const [val, count] of counts.entries()) {
    if (count > bestCount) {
      bestCount = count;
      bestValue = val;
    }
  }
  return bestValue;
}

/**
 * Proyecta el próximo salario según la mediana de los incrementos porcentuales anuales.
 */
export function projectNextSalary(yearlySalaries) {
  if (yearlySalaries.length < 2) {
    return yearlySalaries.at(-1) ?? 0;
  }
  const growthRates = [];
  for (let i = 1; i < yearlySalaries.length; i++) {
    const prev = yearlySalaries[i - 1];
    const curr = yearlySalaries[i];
    if (prev > 0) {
      growthRates.push((curr - prev) / prev);
    }
  }
  const medianGrowth = median(growthRates);
  const lastSalary = yearlySalaries.at(-1);
  return Math.round(lastSalary * (1 + medianGrowth));
}

/**
 * Agrupa registros `{ person, company, year, salary }` por empresa usando `Object.groupBy`.
 */
export function companyMedianByYear(records, companyName) {
  const byCompany = Object.groupBy(records, (r) => r.company);
  const companyRecords = byCompany[companyName] ?? [];
  const byYear = Object.groupBy(companyRecords, (r) => String(r.year));

  return Object.fromEntries(
    Object.entries(byYear).map(([year, items]) => [
      year,
      median(items.map((item) => item.salary)),
    ])
  );
}
