# 03 — Proyecto Caja Registradora (Java 25 LTS)

Refactorización moderna del proyecto `CajaRegistradora` (`Product`, `Meat`, `Potato`, `Rice`, `Database`, `Register`) aplicando **Java 25**:
* Jerarquía cerrada con `sealed interface Producto permits Carne, Papa, Arroz`.
* Precisión monetaria exacta con `BigDecimal` (sin errores de redondeo de `double`).
* Control de stock, registro de compras (reposición), ventas con validación y arqueo total.

## Ejecución

```bash
java projects/caja/CajaRegistradoraApp.java
java -ea tests/CajaRegistradoraTest.java
```
