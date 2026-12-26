"""
Lección 02.2 — Cadenas de texto (`str`), f-strings, slicing y métodos comunes.

Las cadenas en Python son **inmutables**: métodos como `.upper()`, `.strip()` o `.replace()`
siempre devuelven una nueva cadena sin modificar la original.

Documentación oficial (Python 3.14):
- Strings: https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str
"""

print("=== 1. Comillas, multilínea y f-strings ===")
nombre = "Matías"
multilinea = """Línea 1
Línea 2"""
print(f"Hola {nombre}, largo de 'Murciélago': {len('Murciélago')}")
print(multilinea)

print("\n=== 2. Slicing (`texto[inicio:fin:paso]`) ===")
texto = "Este es un texto"
print("texto[0:4]: ", texto[0:4])
print("texto[:5]:  ", texto[:5])
print("texto[8:]:  ", texto[8:])
print("texto[-5:]: ", texto[-5:])
print("invertido:  ", texto[::-1])

print("\n=== 3. Métodos esenciales y normalización ===")
con_espacios = "   Fundamentos de Python   "
limpio = con_espacios.strip()
print("strip():  ", repr(limpio))
print("upper():  ", limpio.upper())
print("lower():  ", limpio.lower())
print("replace():", "Curso de JavaScript".replace("JavaScript", "Python"))
print("split():  ", limpio.split())
print("join():   ", " - ".join(["Python", "3.14", "Moderno"]))

# Búsqueda insensible a mayúsculas (casefold es más completo que lower para Unicode)
frase = "Este texto tiene MAYÚSCULAS y minúsculas"
print("¿Contiene 'mayúsculas'?:", "mayúsculas".casefold() in frase.casefold())
