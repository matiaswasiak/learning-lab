"""
Lección 05.2 — Cómo crear e importar tus propios paquetes en Python.

Un **paquete** es una carpeta con un archivo `__init__.py` que agrupa módulos relacionados.
- `__init__.py` se ejecuta una sola vez la primera vez que se importa el paquete.
- `__all__` define explícitamente la API pública que exporta el paquete.

Documentación oficial (Python 3.14):
- Módulos y paquetes: https://docs.python.org/3/tutorial/modules.html#packages
"""

import demo_pkg
from demo_pkg import URL, func_1, func_3
from demo_pkg.mod_1 import func_2
from demo_pkg.mod_2 import func_4

if __name__ == "__main__":
    print("=== API pública re-exportada desde demo_pkg/__init__.py ===")
    print("URL:", URL)
    print("func_1():", func_1())
    print("func_3():", func_3())

    print("\n=== Importaciones explícitas desde submódulos ===")
    print("func_2():", func_2())
    print("func_4():", func_4())

    print("\n=== Acceso mediante el namespace del paquete ===")
    print("demo_pkg.__all__:", demo_pkg.__all__)
