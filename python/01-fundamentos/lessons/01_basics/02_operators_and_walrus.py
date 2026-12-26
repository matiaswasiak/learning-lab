"""
Lección 01.2 — Operadores aritméticos, de asignación, walrus (`:=`), comparación y lógicos.

Documentación oficial (Python 3.14):
- Expresiones y operadores: https://docs.python.org/3/reference/expressions.html
- Operador walrus (`:=`):   https://docs.python.org/3/whatsnew/3.8.html#assignment-expressions
"""

print("=== 1. Operadores aritméticos ===")
x, y = 10, 3
print(f"{x} + {y}  = {x + y}")
print(f"{x} - {y}  = {x - y}")
print(f"{x} * {y}  = {x * y}")
print(f"{x} / {y}  = {x / y:.4f} (siempre devuelve float)")
print(f"{x} // {y} = {x // y} (división entera)")
print(f"{x} % {y}  = {x % y} (módulo / resto)")
print(f"{x} ** {y} = {x ** y} (potencia)")

print("\n=== 2. Operadores de asignación compuesta y walrus (`:=`) ===")
acum = 5
acum += 3   # 8
acum -= 2   # 6
acum *= 4   # 24
acum //= 5  # 4
acum **= 2  # 16
print("acum final:", acum)

# Walrus (`:=`): asigna y evalúa en una sola expresión (útil en `if` y `while`)
texto = "Fundamentos de Python 3.14"
if (longitud := len(texto)) > 10:
    print(f"Texto largo detectado ({longitud} caracteres).")

print("\n=== 3. Comparación encadenada y operadores lógicos ===")
a, b, c = 5, 3, 1
print("a > b > c (encadenada):", a > b > c)
print("a == 5 and b < a:      ", a == 5 and b < a)
print("a < b or b > c:        ", a < b or b > c)
print("not False:             ", not False)
