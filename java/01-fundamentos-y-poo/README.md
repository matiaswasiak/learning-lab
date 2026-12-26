# 01 — Fundamentos de Java 25 y Programación Orientada a Objetos

Consolida `JavaDesdeCero` y los ejercicios de POO de `java` (Argentina Programa: `Monedero`, `CoronaCircular`, `Nota`, `InteresCompuesto`) usando características modernas de **Java 25 LTS** (`record`, `sealed interface`, Pattern Matching en `switch`, `BigDecimal`).

## Contenido

* [`lessons/TiposYControlModerno.java`](./lessons/TiposYControlModerno.java) — `record`, `sealed interface`, Pattern Matching exhaustivo en `switch` y `BigDecimal` con `RoundingMode.HALF_UP`.
* [`lessons/EjerciciosPOO.java`](./lessons/EjerciciosPOO.java) — Refactorización moderna de `Monedero`, `CoronaCircular`, `Nota` e `InteresCompuesto`.
* [`tests/FundamentosTest.java`](./tests/FundamentosTest.java) — Suite de assertions ejecutable con `java -ea`.

## Ejecución

```bash
java lessons/TiposYControlModerno.java
java -ea tests/FundamentosTest.java
```

## Referencias oficiales

* [Record Classes](https://docs.oracle.com/en/java/javase/25/language/records.html)
* [Pattern Matching for `switch`](https://docs.oracle.com/en/java/javase/25/language/pattern-matching-switch-expressions-and-statements.html)
