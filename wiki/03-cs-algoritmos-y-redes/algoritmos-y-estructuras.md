# Algoritmos, Estructuras de Datos y Complejidad Computacional

Referencia consolidada de sistemas de tipado, Tipos Abstractos de Datos (**ADTs**), paradigmas algorítmicos, algoritmos de ordenamiento y análisis asintótico ($O$, $\Omega$, $\Theta$).

---

## 1. Cuadrante de Sistemas de Tipado

| | **Tipado Fuerte** (no mezcla tipos implícitamente) | **Tipado Débil** (coerción implícita frecuente) |
|---|---|---|
| **Estático** (en compilación) | Java, C#, TypeScript (`strict`), Rust, Haskell | C, C++ |
| **Dinámico** (en ejecución) | Python, Ruby, Elixir | JavaScript, PHP |

---

## 2. Estructuras de Datos y Árbol de Decisión

```mermaid
flowchart TD
    Q1{"¿Uno o varios datos?"}
    Q1 -- "Uno" --> Prim["Primitivos / Escalares\nint, float, bool, char, string"]
    Q1 -- "Varios" --> Q2{"¿Acceso por clave única?"}
    Q2 -- "Sí" --> Map["HashMap / Diccionario\nO(1) promedio"]
    Q2 -- "No" --> Q3{"¿Orden estricto LIFO / FIFO?"}
    Q3 -- "LIFO" --> Stack["Pila / Stack\npush, pop, peek"]
    Q3 -- "FIFO" --> Queue["Cola / Queue\nenqueue, dequeue"]
    Q3 -- "No" --> Q4{"¿Relaciones jerárquicas o redes?"}
    Q4 -- "Jerarquía acíclica" --> Tree["Árbol / BST\nn nodos, n-1 aristas"]
    Q4 -- "Red general" --> Graph["Grafo G=(V, E)\nLista o Matriz de adyacencia"]
    Q4 -- "Secuencia lineal" --> Seq["Array (contiguo O(1)) o\nLinked List (dinámica)"]
```

### Contratos de los ADTs principales
* **Array:** memoria contigua de tamaño fijo, acceso por índice $O(1)$, inserción intermedia $O(n)$.
* **Linked List:** nodos `(dato, puntero al siguiente)`, inserción al frente $O(1)$, búsqueda $O(n)$.
* **Stack (LIFO):** `push`, `pop`, `peek`, `isEmpty` (usado en *call stack*, undo/redo, validación de paréntesis).
* **Queue (FIFO):** `enqueue`, `dequeue`, `peek` (usado en colas de tareas, buffers, BFS). En implementación circular/array, los índices `front` y `rear` inician en `-1`; al insertar se valida `isFull()` y al extraer `isEmpty()`.
* **Árboles:** raíz (nivel 0), padre/hijos/hermanos, hojas (*leaves*), profundidad (raíz → nodo) y altura (nodo → hoja más profunda). Recorridos: **Pre-order**, **In-order** (ordenado en BST) y **Post-order**.

---

## 3. Paradigmas Algorítmicos

1. **Recursividad:** exige siempre un **caso base** y una reducción hacia él. Cada llamada apila un marco en el *call stack*.
2. **Divide & Conquer:** divide el problema en subproblemas independientes, los resuelve recursivamente y combina resultados (ej. *Merge Sort*, *Quick Sort*, búsqueda binaria).
3. **Programación Dinámica (DP):** cuando los subproblemas se **solapan**, almacena sus resultados (*Top-Down* con memoización o *Bottom-Up* con tabulación) para bajar de exponencial $O(2^n)$ a polinomial $O(n)$. Ej.: `factorial[0] = 1`, `fib(n) = fib(n-1) + fib(n-2)`.
4. **Greedy (Voraz):** toma la mejor decisión local en cada paso (ej. dar cambio en sistemas monetarios canónicos: `36 = 20 + 10 + 5 + 1`). Es muy rápido, pero no garantiza el óptimo global en todos los problemas.

---

## 4. Comparativa de Algoritmos de Ordenamiento

| Algoritmo | Mejor caso | Promedio | Peor caso | Memoria extra | Estable | Notas prácticas |
|---|---|---|---|---|---|---|
| **Bubble Sort** | $O(n)$ *(con bandera)* | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Sí | Solo educativo |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No | Mínimo número de intercambios |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Sí | Muy rápido para arrays pequeños o casi ordenados |
| **Merge Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Sí | Predecible; ideal para datos externos/listas enlazadas |
| **Quick Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ | No | Excelente localidad de caché; con buen pivote es rapidísimo en memoria |

> **Implementaciones ejecutables en `learning-lab`:** ver [`mergeSort` y `quickSort`](../../bootcamp-henry/01-algoritmos-y-fundamentos/lessons/01_recursion_y_ordenamiento.js) y [`ArbolBinarioBusqueda` en Java 25](../../java/02-estructuras-de-datos/lessons/EstructurasDatos.java).

---

## 5. Complejidad Asintótica ($O$, $\Omega$, $\Theta$)

* **Big-O ($O$):** cota superior (peor caso).
* **Big-Omega ($\Omega$):** cota inferior (mejor caso).
* **Big-Theta ($\Theta$):** cota ajustada (cuando mejor y peor crecen al mismo orden).

**Jerarquía de crecimiento (de mejor a peor):**
$$O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$
