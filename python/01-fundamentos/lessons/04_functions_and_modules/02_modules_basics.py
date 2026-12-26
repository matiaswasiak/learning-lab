"""
Lección 04.2 — Importar módulos propios y usar `if __name__ == "__main__":`.

Documentación oficial (Python 3.14):
- Módulos: https://docs.python.org/3/tutorial/modules.html
"""

import math_ops


def main() -> None:
    print("sumar(2, 3):      ", math_ops.sumar(2, 3))
    print("restar(10, 4):    ", math_ops.restar(10, 4))
    print("multiplicar(3, 5):", math_ops.multiplicar(3, 5))
    print("dividir(10, 2):   ", math_ops.dividir(10, 2))


if __name__ == "__main__":
    main()
