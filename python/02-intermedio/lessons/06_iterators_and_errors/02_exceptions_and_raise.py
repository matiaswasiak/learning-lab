"""
Lección 06.2 — Excepciones comunes, `assert` y `raise` (excepciones propias).

Buenas prácticas oficiales:
- Usar `assert` SOLO para invariantes internos y tests (`python -O` los elimina).
- Al lanzar errores con `raise`, usar excepciones específicas (`ValueError`, `TypeError`, etc.)
  o clases propias que hereden de una excepción estándar, evitando `raise Exception(...)`.

Documentación oficial (Python 3.14):
- Errores y excepciones: https://docs.python.org/3/tutorial/errors.html
- Jerarquía built-in:    https://docs.python.org/3/library/exceptions.html#exception-hierarchy
"""

print("=== 1. Excepciones comunes en tiempo de ejecución ===")
examples = [
    ("División por cero (0 / 0)", lambda: 0 / 0),
    ("Variable no definida", lambda: eval("variable_inexistente")),
    ("Tipos incompatibles ('10' + 5)", lambda: "10" + 5),  # type: ignore[operator]
    ("Valor inválido (int('abc'))", lambda: int("abc")),
    ("Clave inexistente en dict", lambda: {"pais": "Argentina"}["poblacion"]),
    ("Índice fuera de rango", lambda: [10, 20][5]),
]

for description, action in examples:
    try:
        action()
    except Exception as error:
        print(f"- {description} -> {type(error).__name__}: {error}")

print("\n=== 2. `assert`: verificaciones rápidas de desarrollo/tests ===")


def add(x: int, y: int) -> int:
    return x + y


assert add(2, 2) == 4
print("assert add(2, 2) == 4 -> OK")

try:
    assert add(2, 2) == 5, "Esperaba 5 pero add(2, 2) devolvió 4"
except AssertionError as error:
    print(f"assert fallido -> {type(error).__name__}: {error}")

print("\n=== 3. `raise` con excepciones específicas y clases de dominio ===")


class UnderageError(ValueError):
    """Excepción de negocio cuando la edad no cumple el mínimo legal."""


def validate_age(age: int) -> str:
    if age < 0:
        raise ValueError("La edad no puede ser negativa.")
    if age < 18:
        raise UnderageError(f"No se permiten menores de edad (recibido: {age}).")
    return f"Acceso permitido (edad: {age})"


for sample_age in (10, -5, 21):
    try:
        print(validate_age(sample_age))
    except UnderageError as error:
        print(f"Regla de negocio -> {type(error).__name__}: {error}")
    except ValueError as error:
        print(f"Dato inválido    -> {type(error).__name__}: {error}")
