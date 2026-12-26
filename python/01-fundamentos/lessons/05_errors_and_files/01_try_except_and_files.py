"""
Lección 05.1 — Introducción a `try / except / finally` y archivos con `pathlib.Path`.

Documentación oficial (Python 3.14):
- Errores:  https://docs.python.org/3/tutorial/errors.html
- Archivos: https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files
"""

from pathlib import Path
import tempfile

print("=== 1. Manejo básico de errores ===")
try:
    _ = 10 / 0
except ZeroDivisionError as err:
    print(f"Capturado ZeroDivisionError: {err}")
finally:
    print("El bloque `finally` se ejecuta siempre.")

print("\n=== 2. Lectura y escritura segura de archivos (con encoding='utf-8') ===")
with tempfile.TemporaryDirectory() as tmp_dir:
    archivo = Path(tmp_dir) / "saludo.txt"

    # Modo "x": creación exclusiva (crea el archivo si no existe)
    with archivo.open(mode="x", encoding="utf-8") as f:
        f.write("Primera línea en UTF-8 (con acentos: áéíóú)\n")

    # Modo "a": agrega al final sin borrar lo anterior
    with archivo.open(mode="a", encoding="utf-8") as f:
        f.write("Segunda línea agregada con modo 'a'\n")

    # Modo "r": lectura
    with archivo.open(mode="r", encoding="utf-8") as f:
        print(f.read().rstrip())
