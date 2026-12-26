"""
Lección 06.1 — Iteradores, `next()`, `StopIteration` y Generadores (`yield`).

Conceptos clave:
- **Iterable**: objeto que sabe devolver un iterador (`list`, `range`, `str`, `dict`, archivos).
- **Iterador**: objeto con estado que entrega elementos uno a uno vía `next()` hasta lanzar `StopIteration`.
- **Generador**: función con `yield` o expresión `(x for x in ...)` que produce valores bajo demanda
  (evaluación perezosa -> consumo mínimo de memoria).

Documentación oficial (Python 3.14):
- Iteradores:  https://docs.python.org/3/tutorial/classes.html#iterators
- Generadores: https://docs.python.org/3/tutorial/classes.html#generators
"""

from collections.abc import Iterator

print("=== 1. Bucle `for` (llama a iter() y next() internamente) ===")
for i in range(1, 4):
    print(i)

print("\n=== 2. Iteración manual con iter() y next() ===")
# range(1, 4) genera 1, 2 y 3 (el 4 queda excluido)
my_iter = iter(range(1, 4))
print("Iterador:", my_iter)
print("1er next():", next(my_iter))  # 1
print("2do next():", next(my_iter))  # 2
print("3er next():", next(my_iter))  # 3

print("\n=== 3. Qué pasa si te pasás del rango: StopIteration ===")
try:
    print("4to next():", next(my_iter))
except StopIteration:
    print("Excepción capturada -> StopIteration: el iterador se agotó.")

# Alternativa segura sin excepción: pasar un valor por defecto a next()
print("next() con default:", next(my_iter, "Sin más elementos"))

print("\n=== 4. Generadores con `yield` y expresiones generadoras ===")


def countdown(start: int) -> Iterator[int]:
    """Genera números hacia atrás de uno en uno sin crear una lista en memoria."""
    current = start
    while current > 0:
        yield current
        current -= 1


print("countdown(3):", list(countdown(3)))

# Expresión generadora: ideal dentro de sum(), any(), all(), max()
squares_sum = sum(n * n for n in range(1, 6))
print("Suma de cuadrados 1..5 (generador):", squares_sum)
