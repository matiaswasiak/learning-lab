"""
Lección 03.1 — Funciones, anotaciones de tipo y parámetros modernos.

Cubre:
- Definición con `def`, docstrings y type hints (PEP 484 / PEP 649 en Python 3.14).
- Valores por defecto y la trampa clásica de los defaults mutables (`[]`, `{}`).
- Parámetros posicionales únicamente (`/`), keyword-only (`*`), `*args` y `**kwargs`.

Documentación oficial (Python 3.14):
- https://docs.python.org/3/tutorial/controlflow.html#defining-functions
- https://docs.python.org/3/tutorial/controlflow.html#special-parameters
"""


def greet(name: str, greeting: str = "Hola") -> str:
    """Construye un saludo formateado."""
    return f"{greeting}, {name}!"


def sum_range(start: int, stop: int) -> int:
    """Suma todos los enteros en [start, stop) usando la función built-in `sum()`."""
    return sum(range(start, stop))


# --- Parámetros especiales: `/` (solo posicional) y `*` (solo por nombre) ---
def calculate_total(price: float, /, *, tax_rate: float = 0.21, discount: float = 0.0) -> float:
    """
    `price` se pasa únicamente por posición.
    `tax_rate` y `discount` se pasan únicamente por nombre (claridad en llamadas).
    """
    subtotal = max(0.0, price - discount)
    return round(subtotal * (1 + tax_rate), 2)


# --- Trampa clásica: NUNCA usar listas o dicts como valor por defecto ---
# Mal: `def add_item(item, bucket=[]):` -> todas las llamadas comparten la MISMA lista!
# Bien: usar `None` y crear una nueva lista dentro de la función.
def add_item(item: str, bucket: list[str] | None = None) -> list[str]:
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket


# --- `*args` y `**kwargs` ---
def summarize(*numbers: float, label: str = "Resumen", **metadata: str) -> str:
    total = sum(numbers)
    meta = ", ".join(f"{k}={v}" for k, v in metadata.items())
    return f"{label}: total={total} ({meta})" if meta else f"{label}: total={total}"


if __name__ == "__main__":
    print("=== 1. Funciones básicas y valores por defecto ===")
    print(greet("Matias"))
    print(greet("Matias", greeting="Buenas"))

    r1 = sum_range(1, 11)
    r2 = sum_range(r1, r1 * 2)
    print(f"sum_range(1, 11) = {r1} | sum_range({r1}, {r1 * 2}) = {r2}")

    print("\n=== 2. Parámetros `/` y `*` ===")
    print("Total con IVA 21%:", calculate_total(1000.0))
    print("Total con descuento:", calculate_total(1000.0, tax_rate=0.105, discount=100.0))

    print("\n=== 3. Evitar defaults mutables ===")
    first_list = add_item("sentadilla")
    second_list = add_item("banca")
    print("Lista 1:", first_list, "| Lista 2:", second_list, "(independientes!)")

    print("\n=== 4. *args y **kwargs ===")
    print(summarize(10, 20, 30, label="Pesos", unidad="kg", atleta="Matias"))
