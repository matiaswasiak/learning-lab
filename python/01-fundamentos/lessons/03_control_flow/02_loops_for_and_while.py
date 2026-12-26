"""
Lección 03.2 — Bucles `for`, `while`, `range`, `enumerate`, `break` y `continue`.

Documentación oficial (Python 3.14):
- for / range / break / continue: https://docs.python.org/3/tutorial/controlflow.html#for-statements
"""

print("=== 1. Bucle `for` con `enumerate()` y `range()` ===")
frutas = ["Manzana", "Naranja", "Kiwi"]
for idx, fruta in enumerate(frutas, start=1):
    print(f"  {idx}. {fruta}")

print("Pares del 0 al 8:", list(range(0, 10, 2)))

print("\n=== 2. `break`, `continue` y cláusula `else` en bucles ===")
# El `else` de un bucle se ejecuta SOLO si el bucle terminó sin pasar por `break`
numeros = [2, 4, 6, 8]
for n in numeros:
    if n % 2 != 0:
        print(f"Impar encontrado: {n}")
        break
else:
    print("Todos los números de la lista eran pares.")

print("\n=== 3. Bucle `while` con `continue` y `break` ===")
i = 0
impares: list[int] = []
while i < 10:
    i += 1
    if i % 2 == 0:
        continue  # Salta el resto de la iteración
    if i == 9:
        break  # Sale del bucle inmediatamente
    impares.append(i)
print("Impares acumulados antes del 9:", impares)
