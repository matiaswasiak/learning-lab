"""
Lección 03.1 — Condicionales (`if / elif / else`) y Pattern Matching (`match / case`).

`match / case` (introducido en Python 3.10) no es solo un `switch`: permite desestructurar
tuplas, diccionarios, patrones con `|` y guardas con `if`.

Documentación oficial (Python 3.14):
- Control flow & match: https://docs.python.org/3/tutorial/controlflow.html#match-statements
"""

print("=== 1. if / elif / else ===")
x, y, z = 5, 3, 1
if x > y and x > z:
    print("x es el mayor de los tres")
elif x == y:
    print("x es igual a y")
else:
    print("x no es el mayor")

print("\n=== 2. match / case básico (temática Powerlifting) ===")


def plan_del_dia(ejercicio: str) -> str:
    match ejercicio.strip().lower():
        case "squat" | "sentadilla":
            return "Hoy es día de Sentadillas"
        case "bench" | "banca":
            return "Hoy es día de Press Banca"
        case "deadlift" | "peso muerto":
            return "Hoy es día de Peso Muerto"
        case _:
            return "Hoy es día de descanso"


for lift in ("squat", "banca", "descanso"):
    print(f"  {lift} -> {plan_del_dia(lift)}")

print("\n=== 3. Pattern matching estructural con guardas ===")


def clasificar_punto(punto: tuple[int, int]) -> str:
    match punto:
        case (0, 0):
            return "Origen"
        case (x, 0):
            return f"Sobre el eje X en {x}"
        case (0, y):
            return f"Sobre el eje Y en {y}"
        case (x, y) if x == y:
            return f"Diagonal principal ({x}, {y})"
        case (x, y):
            return f"Punto general ({x}, {y})"


for pt in ((0, 0), (4, 0), (3, 3), (2, 7)):
    print(f"  {pt} -> {clasificar_punto(pt)}")
