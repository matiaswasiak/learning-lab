"""
Lección 06.3 — Patrones modernos de manejo de excepciones (Python 3.14).

Cubre:
1. Flujo completo `try / except / else / finally`.
2. **Novedad Python 3.14 (PEP 758):** `except ValueError, ZeroDivisionError:` sin paréntesis
   cuando no se usa cláusula `as`.
3. Encadenamiento de excepciones con `raise ... from error` para preservar la causa raíz.
4. Por qué NUNCA usar `except:` desnudo (atrapa hasta Ctrl+C / `KeyboardInterrupt`).

Documentación oficial (Python 3.14):
- Handling Exceptions: https://docs.python.org/3/tutorial/errors.html#handling-exceptions
- PEP 758 (3.14):      https://docs.python.org/3/whatsnew/3.14.html#pep-758-allow-except-and-except-expressions-without-brackets
"""

print("=== 1. Flujo completo: try / except / else / finally ===")


def safe_divide(a: float, b: float) -> float | None:
    try:
        result = a / b
    except ZeroDivisionError:
        print(f"  [except] No se puede dividir {a} por 0.")
        return None
    else:
        # Solo corre si el bloque `try` terminó sin errores
        print(f"  [else] {a} / {b} = {result}")
        return result
    finally:
        # Corre SIEMPRE (haya error, return o éxito)
        print("  [finally] Limpieza finalizada.")


safe_divide(10, 2)
safe_divide(10, 0)

print("\n=== 2. Python 3.14 (PEP 758): múltiples excepciones sin paréntesis ===")


def parse_and_invert(raw: str) -> float | None:
    try:
        value = float(raw)
        return 1.0 / value
    except ValueError, ZeroDivisionError:
        # Sintaxis nueva en Python 3.14 (cuando necesitás `as err`, seguí usando paréntesis)
        print(f"  Entrada inválida o cero: {raw!r}")
        return None


for raw_value in ("4", "0", "abc"):
    print(f"parse_and_invert({raw_value!r}) ->", parse_and_invert(raw_value))

print("\n=== 3. Exception chaining (`raise ... from err`) ===")


class ConfigError(RuntimeError):
    """Error de configuración de la aplicación."""


def load_port(raw_port: str) -> int:
    try:
        return int(raw_port)
    except ValueError as err:
        raise ConfigError(f"Puerto inválido en configuración: {raw_port!r}") from err


try:
    load_port("ocho-mil")
except ConfigError as error:
    print(f"Error principal: {type(error).__name__}: {error}")
    print(f"Causa original:  {type(error.__cause__).__name__}: {error.__cause__}")
