# 02 — Estructuras de Datos Genéricas en Java 25

Consolida `TiposDeDatos` implementando desde cero y con genéricos seguros las estructuras clásicas: **Lista Enlazada**, **Pila (LIFO)**, **Cola (FIFO)** y **Árbol Binario de Búsqueda (BST)**, junto con su equivalencia en `java.util`.

## Equivalencias en producción (`java.util`)

| Estructura implementada | Equivalente estándar en Java 25 |
|---|---|
| `ListaEnlazada<T>` | `java.util.LinkedList<T>` / `ArrayList<T>` |
| `Pila<T>` (LIFO) | `java.util.ArrayDeque<T>` (`push`/`pop`) — preferir sobre `java.util.Stack` |
| `Cola<T>` (FIFO) | `java.util.ArrayDeque<T>` (`offer`/`poll`) |
| `ArbolBinarioBusqueda<T>` | `java.util.TreeSet<T>` / `TreeMap<K, V>` (Red-Black Tree) |

## Ejecución

```bash
java -ea tests/EstructurasTest.java
```

## Referencias oficiales

* [Java Collections Framework Overview](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/doc-files/coll-overview.html)
