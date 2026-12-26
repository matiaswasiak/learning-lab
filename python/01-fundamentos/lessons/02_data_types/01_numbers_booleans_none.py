"""
Lección 02.1 — Números (`int`, `float`, `complex`), Booleanos (`bool`) y `None`.

Buenas prácticas clave:
- Comparar siempre con `is None` / `is not None` (nunca `== None`).
- Usar guiones bajos en números grandes para legibilidad (`1_000_000`).

Documentación oficial (Python 3.14):
- Tipos numéricos: https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex
- Truth Value Testing: https://docs.python.org/3/library/stdtypes.html#truth-value-testing
"""

print("=== 1. Tipos numéricos y conversiones ===")
entero = 1_000
flotante = 2.75
complejo = 5 + 2j

print(f"entero={entero} ({type(entero).__name__})")
print(f"flotante={flotante} ({type(flotante).__name__})")
print(f"complejo={complejo} ({type(complejo).__name__})")
print("int(2.75) trunca hacia cero ->", int(flotante))
print("float(5) ->", float(5))

print("\n=== 2. Booleanos y Truthiness (valores verdaderos/falsos) ===")
# Son falsy: False, None, 0, 0.0, "", [], (), {}, set()
valores = [True, False, 1, 0, "hola", "", [1], [], None]
for val in valores:
    print(f"  bool({val!r:<6}) -> {bool(val)}")

print("\n=== 3. `None`: ausencia intencional de valor ===")
resultado: str | None = None
print("type(None):", type(resultado).__name__)
print("resultado is None:", resultado is None)
