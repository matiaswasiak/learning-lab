"""
Lección 01.1 — Sintaxis, indentación, comentarios, variables y asignación múltiple.

Reglas de estilo PEP 8:
- Indentación de 4 espacios (nunca mezclar tabs y espacios).
- Variables y funciones en `snake_case`; clases en `PascalCase`; constantes en `MAYUSCULAS`.
- Python distingue mayúsculas y minúsculas (`x` y `X` son variables distintas).

Documentación oficial (Python 3.14):
- Introducción: https://docs.python.org/3/tutorial/introduction.html
- PEP 8:        https://peps.python.org/pep-0008/#naming-conventions
"""

# 1. Indentación: define bloques de código (no se usan llaves `{}`)
if 5 > 3:
    print("5 es mayor que 3")

# 2. Variables y reasignación (tipado dinámico)
mensaje = "Esta es una variable"
print("Inicial:", mensaje)
mensaje = "Valor actualizado"
print("Actualizado:", mensaje)

# Convenciones PEP 8
snake_case = "variables y funciones"
CONSTANTE_MAXIMA = 100
print(f"Convenciones -> {snake_case} | constante={CONSTANTE_MAXIMA}")

# 3. Asignación múltiple y desempaquetado
x, y, z = "Manzana", "Naranja", "Banana"
print(f"Frutas: {x}, {y}, {z}")

a = b = c = "Mandarina"
print(f"Mismo valor: {a}, {b}, {c}")

# Intercambio (swap) idiomático sin variable temporal
a, b = "Squat", "Bench"
a, b = b, a
print(f"Después de swap: a={a}, b={b}")

# Ejemplo personal (Powerlifting)
s, b, d = "Squat", "Bench", "Deadlift"
print(f"Hoy toca entrenar {s} y {b} (y mañana {d}).")
