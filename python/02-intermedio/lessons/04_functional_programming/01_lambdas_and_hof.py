"""
Lección 04.1 — Funciones `lambda` y Funciones de Orden Superior (HOF).

Regla oficial de PEP 8:
- Usá `def` siempre que la función vaya a tener nombre (mejor traceback y legibilidad).
- Reservá `lambda` para callbacks cortos pasados en línea (ej. `key=` en `sorted`, `min`, `max`).

Una **función de orden superior (HOF)** es aquella que recibe otra función como argumento
o devuelve una función como resultado.

Documentación oficial (Python 3.14):
- Lambdas: https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions
- PEP 8 (E731): https://peps.python.org/pep-0008/#programming-recommendations
- Callable: https://docs.python.org/3/library/collections.abc.html#collections.abc.Callable
"""

from collections.abc import Callable


def increment(x: int) -> int:
    return x + 1


def full_name(name: str, last_name: str) -> str:
    return f"Full name is {name.title()} {last_name.title()}"


def apply_and_add(x: int, func: Callable[[int], int]) -> int:
    """Función de orden superior: recibe un entero y una función `int -> int`."""
    return x + func(x)


def make_multiplier(factor: int) -> Callable[[int], int]:
    """HOF que devuelve una nueva función (closure)."""

    def multiply(value: int) -> int:
        return value * factor

    return multiply


if __name__ == "__main__":
    print("=== 1. Funciones normales con def (preferidas sobre asignar lambdas) ===")
    print("increment(10):", increment(10))
    print(full_name("matias", "wasiak"))

    print("\n=== 2. HOF recibiendo función por nombre o lambda en línea ===")
    print("Con def increment:", apply_and_add(2, increment))
    print("Con lambda inline:", apply_and_add(2, lambda n: n * 10))

    print("\n=== 3. Caso real donde `lambda` brilla: `key=` en sorted() ===")
    products = [
        {"name": "camisa", "price": 100},
        {"name": "zapatos", "price": 500},
        {"name": "pantalones", "price": 300},
    ]
    by_price = sorted(products, key=lambda item: item["price"])
    print("Ordenados por precio:", by_price)

    print("\n=== 4. HOF que devuelve función ===")
    triple = make_multiplier(3)
    print("triple(7):", triple(7))
