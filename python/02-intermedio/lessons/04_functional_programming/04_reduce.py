"""
Lección 04.4 — `functools.reduce()` y alternativas idiomáticas (`sum`, `math.prod`, `operator`).

`functools.reduce(func, iterable, initial=...)` aplica una función de dos argumentos de forma
acumulativa de izquierda a derecha hasta reducir el iterable a un solo valor.

Novedad en Python 3.14:
- `initial` ahora puede pasarse como argumento por nombre (`initial=0`).
Buena práctica oficial: para sumar usá `sum()`, para multiplicar usá `math.prod()`,
y reservá `reduce()` para acumulaciones personalizadas.

Documentación oficial (Python 3.14):
- functools.reduce: https://docs.python.org/3/library/functools.html#functools.reduce
- operator:         https://docs.python.org/3/library/operator.html
"""

import functools
import math
import operator
from collections import Counter

numbers = [1, 2, 3, 4]


def trace_sum(accumulator: int, item: int) -> int:
    print(f"  accumulator={accumulator} + item={item} -> {accumulator + item}")
    return accumulator + item


print("=== 1. Paso a paso de functools.reduce() ===")
total_traced = functools.reduce(trace_sum, numbers)
print("Resultado:", total_traced)

print("\n=== 2. `reduce` con `operator` e `initial=` (Python 3.14+) ===")
# Pasar `initial=` evita TypeError si la lista viene vacía
empty: list[int] = []
print("reduce(operator.add, numbers, initial=0):", functools.reduce(operator.add, numbers, initial=0))
print("reduce en lista vacía con initial=0:    ", functools.reduce(operator.add, empty, initial=0))

print("\n=== 3. Alternativas built-in más legibles ===")
print("sum(numbers):      ", sum(numbers))
print("math.prod(numbers):", math.prod(numbers))

print("\n=== 4. Caso real útil para `reduce`: combinar varios Counter ===")
daily_sales = [
    Counter(cafe=3, medialuna=5),
    Counter(cafe=2, tostado=2),
    Counter(medialuna=1, tostado=3),
]
weekly_totals = functools.reduce(operator.add, daily_sales, initial=Counter())
print("Ventas combinadas:", weekly_totals)
