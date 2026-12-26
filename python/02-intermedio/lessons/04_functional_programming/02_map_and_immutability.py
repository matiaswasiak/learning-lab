"""
Lección 04.2 — `map()` e Inmutabilidad (evitar mutar diccionarios originales).

Puntos clave:
1. `map(func, iterable)` devuelve un **iterador perezoso** (no una lista hasta que lo consumís).
2. En Python idiomático, para transformaciones simples suele preferirse una list comprehension.
3. Si modificás un dict in-place (`item["taxes"] = ...`), mutás también la lista original!
   Usá `item | {"taxes": ...}` (operador merge de dicts, Python 3.9+) o `copy.deepcopy()` si
   hay estructuras anidadas.

Documentación oficial (Python 3.14):
- map(): https://docs.python.org/3/library/functions.html#map
- copy:  https://docs.python.org/3/library/copy.html
"""

import copy

print("=== 1. map() vs list comprehension ===")
numbers = [1, 2, 3, 4]
doubled_map = list(map(lambda n: n * 2, numbers))
doubled_comp = [n * 2 for n in numbers]
print("Original:     ", numbers)
print("Con map():    ", doubled_map)
print("Comprehension:", doubled_comp)

print("\n=== 2. map() con múltiples iterables (se detiene en el más corto) ===")
a = [1, 2, 3, 4]
b = [5, 6, 7]
summed = list(map(lambda x, y: x + y, a, b))
print(f"{a} + {b} -> {summed}")

print("\n=== 3. Transformar dicts SIN mutar los originales (inmutabilidad) ===")
items: list[dict[str, str | float]] = [
    {"product": "camisa", "price": 100.0},
    {"product": "pantalones", "price": 300.0},
    {"product": "zapatos", "price": 500.0},
]


def with_taxes(item: dict[str, str | float], rate: float = 0.19) -> dict[str, str | float]:
    """Devuelve un NUEVO diccionario con el campo `taxes`, sin mutar `item`."""
    price = float(item["price"])
    return item | {"taxes": round(price * rate, 2)}


items_with_taxes = list(map(with_taxes, items))
print("Nueva lista (con taxes):", items_with_taxes)
print("Lista original intacta: ", items)

print("\n=== 4. Shallow copy vs Deep copy (objetos anidados) ===")
nested = {"product": "camisa", "tags": ["algodón"]}
shallow = nested.copy()
deep = copy.deepcopy(nested)

shallow["tags"].append("mutado_en_shallow")
deep["tags"].append("solo_en_deep")
print("Original tras shallow copy:", nested)
print("Deep copy independiente:   ", deep)
