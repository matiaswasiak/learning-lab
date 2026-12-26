"""
Lección 01.2 — Operaciones CRUD sobre conjuntos (`set`).

Los sets son mutables: soportan agregar, actualizar y eliminar elementos en O(1) promedio.

Documentación oficial (Python 3.14):
- https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset
"""

countries: set[str] = {"arg", "bra", "chl", "ury"}

print("=== 1. Lectura y pertenencia (O(1)) ===")
print("Tamaño:", len(countries))
print("'chl' in countries:", "chl" in countries)
print("'per' in countries:", "per" in countries)

print("\n=== 2. Agregar elementos: add() y update() ===")
countries.add("per")
countries.add("per")  # Los duplicados se ignoran silenciosamente
print("Después de add('per') x2:", countries)

# update() acepta cualquier iterable (set, list, tuple, etc.)
countries.update({"col", "ecu", "per"}, ["bol"])
print("Después de update():", countries)

print("\n=== 3. Eliminar elementos: remove() vs discard() vs pop() ===")
# `remove(x)` lanza KeyError si `x` no existe.
countries.remove("col")
print("Después de remove('col'):", countries)

try:
    countries.remove("zzz")
except KeyError as error:
    print(f"remove('zzz') lanzó KeyError: {error}")

# `discard(x)` elimina `x` si existe y NO lanza error si falta.
countries.discard("zzz")
countries.discard("bol")
print("Después de discard('zzz') y discard('bol'):", countries)

# `pop()` extrae y devuelve un elemento arbitrario (lanza KeyError si el set está vacío).
extracted = countries.pop()
print("pop() extrajo:", extracted, "| quedan:", countries)

print("\n=== 4. Vaciar el conjunto: clear() ===")
countries.clear()
print("Después de clear():", countries, "| len:", len(countries))
