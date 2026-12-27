# Pensamiento Computacional, Lógica y Programación Estructurada

Síntesis limpia y corregida de lógica proposicional, teoría de conjuntos, representación numérica **IEEE 754**, iteradores en Python, programación defensiva y bases de programación estructurada.

---

## 1. Lógica Proposicional y Teoría de Conjuntos

* **Conectivos lógicos:** Negación ($\neg$), Conjunción ($\land$, Y), Disyunción ($\lor$, O), Condicional ($\Rightarrow$), Bicondicional ($\Leftrightarrow$).
* **Teoría de conjuntos:**
  * Por **extensión** (`C = {rojo, azul, amarillo}`) vs por **comprensión** (`C = {x | x es color primario}`).
  * Operaciones clave: Unión ($A \cup B$), Intersección ($A \cap B$), Diferencia ($A - B$), Complemento ($A'$), pertenencia ($\in, \notin$) y subconjuntos ($\subseteq, \subset$).
* **Teorema de programación estructurada:** cualquier algoritmo computable puede expresarse combinando únicamente **secuencia**, **selección** (`if`/`switch`) e **iteración** (`for`/`while`/`do-while`) + subrutinas.

---

## 2. Mecánicas clave de Python y Computación Numérica

* **Tipos escalares vs no escalares:**
  * **Escalares (indivisibles):** `int`, `float`, `bool`, `None`.
  * **No escalares (con estructura interna):** `str`, `tuple`, `list`, `dict`, `set`.
* **Flotantes IEEE 754:** los decimales en binario tienen precisión finita (`0.1 * 10 != 1.0` al acumular sumas en punto flotante). Regla: comparar flotantes con tolerancia (`abs(a - b) < 1e-9` o `math.isclose(a, b)`) y usar `Decimal` / `BigDecimal` para dinero.
* **Búsqueda de soluciones numéricas:**
  * *Enumeración exhaustiva* (fuerza bruta): simple, pero lenta.
  * *Aproximación con $\epsilon$*: avanza en pasos pequeños hasta cumplir `abs(guess**2 - target) < epsilon`.
  * *Búsqueda binaria / Bisección*: reduce el espacio de búsqueda a la mitad en cada paso ($O(\log n)$).
* **Clonación y ordenamiento en Python:**
  * `list.sort()` ordena de **menor a mayor** in-place (`reverse=True` de mayor a menor); `sorted(iterable)` devuelve una lista nueva sin mutar la original.
  * Para evitar efectos colaterales al copiar listas, usar `.copy()` o `list(original)` (o `copy.deepcopy()` si hay estructuras anidadas).

### Protocolo interno del bucle `for` en Python

```mermaid
flowchart TD
  A["for x in iterable:"] --> B["it = iter(iterable)"]
  B --> C{"next(it)"}
  C -- "Devuelve elemento x" --> D["Ejecuta cuerpo del bucle"]
  D --> C
  C -- "Lanza StopIteration" --> E["Fin del bucle"]
```

---

## 3. Programación Defensiva, EAFP vs LBYL y Testing (ISTQB)

```mermaid
flowchart LR
  subgraph EAFP["EAFP (Idiomático en Python)"]
    E1["Intentar operación directa\ntry: valor = mapa[clave]"] --> E2["except KeyError:\nmanejar ausencia"]
  end
  subgraph LBYL["LBYL (Look Before You Leap)"]
    L1{"if clave in mapa:"} -- "Sí" --> L2["valor = mapa[clave]"]
    L1 -- "No" --> L3["manejar ausencia"]
  end
```

* **Caja Negra vs Caja de Cristal:**
  * *Caja Negra:* valida entradas/salidas según especificación sin depender de la implementación interna.
  * *Caja de Cristal:* diseña casos para cubrir todas las ramas, bucles y excepciones del código.
* **7 Principios del Testing (ISTQB):**
  1. Las pruebas muestran la presencia de defectos, nunca su ausencia total.
  2. Las pruebas exhaustivas son imposibles (priorizar por riesgo).
  3. Probar temprano ahorra tiempo y costo.
  4. Los defectos tienden a agruparse en pocos módulos (Pareto 80/20).
  5. Paradoja del pesticida: repetir siempre los mismos tests deja de encontrar bugs nuevos.
  6. El testing depende del contexto (un sistema médico no se prueba igual que un prototipo).
  7. Falacia de ausencia de errores: sin bugs ≠ útil para el usuario.

> **Práctica ejecutable en `learning-lab`:** iteradores, excepciones y tests `unittest` en [`python/02-intermedio`](../../python/02-intermedio/README.md).
