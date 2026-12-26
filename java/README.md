# Track Java Moderno (Java 25 LTS)

Consolidación y modernización de 4 repositorios de estudio (`JavaDesdeCero`, `TiposDeDatos`, `java` [Argentina Programa] y `CajaRegistradora`) en **3 módulos ejecutables directamente con OpenJDK 25 LTS** (sin Gradle/Maven obligatorio gracias a **JEP 458: Launch Multi-File Source-Code Programs**).

## Cursos del track

| # | Módulo | Temas clave | Proyectos / Práctica | Tests |
|---|---|---|---|---|
| 01 | [`01-fundamentos-y-poo`](./01-fundamentos-y-poo/README.md) | Tipos, `var`, `BigDecimal`, `record`, `sealed interface`, Pattern Matching en `switch` (Java 21–25) | **Monedero**, **Interés Compuesto**, **Corona Circular**, **Nota** | `java -ea` |
| 02 | [`02-estructuras-de-datos`](./02-estructuras-de-datos/README.md) | Genéricos, `ListaEnlazada<T>`, `Pila<T>` (LIFO), `Cola<T>` (FIFO), `ArbolBinarioBusqueda<T>` + equivalencias `java.util` | Implementaciones genéricas desde cero | `java -ea` |
| 03 | [`03-caja-registradora`](./03-caja-registradora/README.md) | Modelado de dominio con `sealed interface` + `record`, dinero exacto con `BigDecimal`, gestión de stock y arqueo | **Caja Registradora** (compra, venta, stock, recibo) | `java -ea` |

## Comandos del track (OpenJDK 25+)

```bash
cd java

# Ejecutar pruebas con assertions activas (-ea)
java -ea 01-fundamentos-y-poo/tests/FundamentosTest.java
java -ea 02-estructuras-de-datos/tests/EstructurasTest.java
java -ea 03-caja-registradora/tests/CajaRegistradoraTest.java

# Ejecutar lecciones y demos directamente
java 01-fundamentos-y-poo/lessons/TiposYControlModerno.java
java 03-caja-registradora/projects/caja/CajaRegistradoraApp.java
```

## Referencias oficiales

* [JDK 25 Official Documentation (Oracle)](https://docs.oracle.com/en/java/javase/25/)
* [Java Language Updates (Records, Sealed Classes, Pattern Matching)](https://docs.oracle.com/en/java/javase/25/language/java-language-changes.html)
* [JEP 458 — Launch Multi-File Source-Code Programs](https://openjdk.org/jeps/458)
