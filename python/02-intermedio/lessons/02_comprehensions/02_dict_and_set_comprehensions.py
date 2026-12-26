"""
Lección 02.2 — Dictionary & Set Comprehensions + `zip(..., strict=True)`.

Sintaxis:
- Dict comprehension: `{clave: valor for elemento in iterable if condición}`
- Set comprehension:  `{expresión for elemento in iterable if condición}`

Nota de buenas prácticas:
- Nunca nombres una variable `dict` (pisa el tipo built-in `dict`).
- En `zip()`, usar `strict=True` (Python 3.10+) detecta errores si las listas tienen distinto largo.

Documentación oficial (Python 3.14):
- Dicts: https://docs.python.org/3/tutorial/datastructures.html#dictionaries
- zip(): https://docs.python.org/3/library/functions.html#zip
"""

import random

# Semilla fija para que la salida sea reproducible al estudiar
rng = random.Random(42)

print("=== 1. Dict comprehension básico ===")
doubles_map = {i: i * 2 for i in range(1, 5)}
print("doubles_map:", doubles_map)

print("\n=== 2. Combinar dos listas con zip(..., strict=True) ===")
names = ["nico", "zule", "santi"]
ages = [12, 56, 98]

pairs = list(zip(names, ages, strict=True))
print("Pares zip:", pairs)

people = {name: age for name, age in zip(names, ages, strict=True)}
print("Diccionario people:", people)

print("\n=== 3. Dict comprehension con filtro sobre .items() ===")
countries = ["arg", "bra", "chl", "ury", "col", "mex", "bol", "per"]
population = {country: rng.randint(1, 100) for country in countries}
print("Población simulada:", population)

large_countries = {
    country: pop for country, pop in population.items() if pop > 50
}
print("Población > 50:    ", large_countries)

print("\n=== 4. Filtrar vocales: dict comprehension vs set comprehension ===")
text = "Hola, soy Matias"
vowels = set("aeiou")

# Dict comprehension: mapea cada vocal encontrada a su mayúscula
vowels_dict = {char: char.upper() for char in text.lower() if char in vowels}
print("Vocales (dict):", vowels_dict)

# Set comprehension: solo las vocales únicas presentes en el texto
vowels_set = {char for char in text.lower() if char in vowels}
print("Vocales (set): ", vowels_set)
