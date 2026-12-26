"""
Lección 03.2 — Retornos múltiples, desempaquetado y `NamedTuple`.

En Python una función devuelve un único objeto; cuando escribís `return a, b, c`,
en realidad devuelve una tupla `(a, b, c)` que luego podés desempaquetar.
Cuando devolvés 3 o más valores relacionados, `typing.NamedTuple` hace el código mucho más legible.

Documentación oficial (Python 3.14):
- Tuplas y desempaquetado: https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences
- NamedTuple: https://docs.python.org/3/library/typing.html#typing.NamedTuple
"""

from typing import NamedTuple


def find_volume_tuple(
    length: float = 1, width: float = 1, depth: float = 1
) -> tuple[float, float, str]:
    """Devuelve múltiples valores empaquetados en una tupla."""
    return length * width * depth, width, "ok"


class BoxMetrics(NamedTuple):
    volume: float
    width: float
    status: str


def find_volume(length: float = 1, width: float = 1, depth: float = 1) -> BoxMetrics:
    """Mismo resultado, pero con campos nombrados (y sigue siendo desempaquetable)."""
    return BoxMetrics(volume=length * width * depth, width=width, status="ok")


if __name__ == "__main__":
    print("=== 1. Desempaquetado de tupla ===")
    volume, width, status = find_volume_tuple(3, 3, 3)
    print(f"volume={volume}, width={width}, status={status}")

    # Desempaquetado ignorando valores con `_` y capturando el resto con `*`
    first, *rest = (10, 20, 30, 40)
    print(f"first={first}, rest={rest}")

    print("\n=== 2. NamedTuple: acceso por nombre Y desempaquetado ===")
    metrics = find_volume(length=4, width=2, depth=3)
    print("Por atributo:", metrics.volume, "| ancho:", metrics.width, "| estado:", metrics.status)
    v, w, s = metrics  # También funciona como tupla normal
    print(f"Desempaquetado: v={v}, w={w}, s={s}")
