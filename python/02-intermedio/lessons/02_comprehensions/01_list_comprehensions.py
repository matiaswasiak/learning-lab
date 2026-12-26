"""
Lección 02.1 — List Comprehensions (listas por comprensión).

Sintaxis general:
    [expresión for elemento in iterable if condición]

Son más concisas y suelen ser más rápidas que construir listas con `for` + `.append()`.
Regla de legibilidad: si necesitás más de 2 cláusulas `for`/`if` anidadas, usá un `for` clásico.

Documentación oficial (Python 3.14):
- https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions
"""

print("=== 1. Transformación simple (for clásico vs comprehension) ===")
doubles_loop: list[int] = []
for n in range(1, 11):
    doubles_loop.append(n * 2)

doubles_comp = [n * 2 for n in range(1, 11)]
print("Con bucle for:    ", doubles_loop)
print("Con comprehension:", doubles_comp)

print("\n=== 2. Comprehension con filtro (`if` al final) ===")
# Solo duplica los números pares del 1 al 10
even_doubles = [n * 2 for n in range(1, 11) if n % 2 == 0]
print("Pares duplicados:", even_doubles)

print("\n=== 3. Expresión condicional (`if/else` al principio) ===")
# Cuando hay `else`, el condicional forma parte de la expresión de transformación (no del filtro)
labels = ["par" if n % 2 == 0 else "impar" for n in range(1, 7)]
print("Etiquetas 1..6:", labels)

print("\n=== 4. Aplanar una matriz (nested comprehension) ===")
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [value for row in matrix for value in row]
print("Matriz:", matrix)
print("Aplanada:", flattened)
