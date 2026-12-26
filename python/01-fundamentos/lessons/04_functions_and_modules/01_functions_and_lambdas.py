"""
Lección 04.1 — Funciones, diferencia entre parámetros y argumentos, y `lambda`.

Terminología oficial (muchas veces confundida):
- **Parámetro:** la variable definida en la firma de la función (`def saludar(nombre)`).
- **Argumento:** el valor concreto que pasás al llamarla (`saludar("Matías")`).

Documentación oficial (Python 3.14):
- Definición de funciones: https://docs.python.org/3/tutorial/controlflow.html#defining-functions
"""

from collections.abc import Callable


def saludar(nombre: str, apellido: str = "Doe") -> str:  # <-- PARÁMETROS
    return f"Hola {nombre} {apellido}"


def crear_multiplicador(factor: int) -> Callable[[int], int]:
    """Devuelve una función (closure) que multiplica por `factor`."""
    return lambda numero: numero * factor


if __name__ == "__main__":
    print(saludar("Matías", "Wasiak"))  # <-- ARGUMENTOS
    print(saludar("Sumi"))  # Usa valor por defecto apellido="Doe"

    duplicar = crear_multiplicador(2)
    triplicar = crear_multiplicador(3)
    print("duplicar(5):", duplicar(5), "| triplicar(5):", triplicar(5))
