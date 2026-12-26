"""
Lección 01.1 — Conjuntos (sets): fundamentos y `frozenset`.

Un `set` es una colección desordenada de elementos únicos y hashables.
Sus dos usos principales son: pruebas de pertenencia en O(1) y eliminar duplicados.

Documentación oficial (Python 3.14):
- Tutorial: https://docs.python.org/3/tutorial/datastructures.html#sets
- Referencia: https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset
"""

print("=== 1. Creación de sets ===")
countries: set[str] = {"col", "mex", "bol"}
print("countries:", countries, "| tipo:", type(countries).__name__)

# Cuidado: `{}` crea un dict vacío, NO un set. Para un set vacío usá `set()`.
empty_set: set[str] = set()
empty_dict: dict[str, str] = {}
print("type(set()):", type(empty_set).__name__, "| type({}):", type(empty_dict).__name__)

# Un set admite cualquier objeto hashable (inmutable): int, str, bool, tuple...
# Nota: en Python `True == 1` y `False == 0`, así que `1` y `True` colisionan en un set.
mixed: set[int | str | bool] = {1, "hola", False}
print("mixed:", mixed)

print("\n=== 2. Construcción desde otros iterables ===")
# Desde str: separa carácter por carácter (sin duplicados)
letters = set("abracadabra")
print("set('abracadabra'):", letters)

# Desde tuple: elimina duplicados automáticamente
from_tuple = set(("abc", "cbv", "as", "abc"))
print("desde tupla:", from_tuple)

print("\n=== 3. Eliminar duplicados de una lista ===")
numbers = [1, 2, 3, 1, 2, 3, 4]
unique_unordered = list(set(numbers))
print("Con set() (no garantiza orden):", unique_unordered)

# Tip profesional (Python 3.7+): dict.fromkeys() deduplica preservando el orden original
unique_ordered = list(dict.fromkeys(numbers))
print("Con dict.fromkeys() (preserva orden):", unique_ordered)

print("\n=== 4. `frozenset`: versión inmutable (hashable) ===")
# A diferencia de `set`, un `frozenset` puede usarse como clave de un dict o dentro de otro set.
mercosur = frozenset({"arg", "bra", "pry", "ury"})
bloques: dict[frozenset[str], str] = {mercosur: "Mercosur"}
print("frozenset como clave de dict:", bloques[mercosur])
