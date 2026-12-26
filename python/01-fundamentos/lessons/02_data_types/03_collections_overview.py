"""
Lección 02.3 — Colecciones integradas: `list`, `tuple`, `set` y `dict`.

Resumen comparativo:
- `list`:  ordenada, mutable, permite duplicados (`[1, 2, 2]`).
- `tuple`: ordenada, inmutable, permite duplicados (`(1, 2, 2)`).
- `set`:   sin orden garantizado, mutable, SIN duplicados (`{1, 2}`).
- `dict`:  pares clave-valor, mantiene orden de inserción (Python 3.7+), claves únicas.

Documentación oficial (Python 3.14):
- Estructuras de datos: https://docs.python.org/3/tutorial/datastructures.html
"""

print("=== 1. Listas (`list`) ===")
vehiculos = ["Auto", "Moto", "Avión"]
vehiculos.append("Barco")
vehiculos.insert(1, "Bicicleta")
print("Lista modificada:", vehiculos, "| slice [0:2]:", vehiculos[0:2])

print("\n=== 2. Tuplas (`tuple`) ===")
# Una tupla de 1 elemento requiere coma final: `("Manzana",)`
tupla_unitaria = ("Manzana",)
tecnologias = ("Python", "JavaScript", "Go")
primero, segundo, tercero = tecnologias
print(f"Unitaria: {tupla_unitaria} ({type(tupla_unitaria).__name__})")
print(f"Desempaquetada: {primero}, {segundo}, {tercero}")

print("\n=== 3. Conjuntos (`set`) ===")
frutas = {"Manzana", "Naranja", "Mandarina", "Manzana"}
frutas.add("Pera")
frutas.discard("Kiwi")  # No falla si no existe
print("Set sin duplicados:", frutas, "| 'Pera' in frutas:", "Pera" in frutas)

print("\n=== 4. Diccionarios (`dict`) ===")
auto: dict[str, str | int] = {"marca": "Renault", "modelo": "Clio", "anio": 2025}
auto["color"] = "verde"
auto.update({"anio": 2026, "puertas": 4})
print("get('marca'):", auto.get("marca"))
print("get('motor', 'N/A'):", auto.get("motor", "N/A"))
for clave, valor in auto.items():
    print(f"  {clave}: {valor}")
