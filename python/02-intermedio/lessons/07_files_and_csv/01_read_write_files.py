"""
Lección 07.1 — Lectura y escritura de archivos con `pathlib.Path` y `with`.

Buenas prácticas oficiales (Python 3.14):
- Usar siempre `with` (context manager): cierra el archivo automáticamente aunque ocurra un error.
- Especificar siempre `encoding="utf-8"` (evita bugs entre Linux, macOS y Windows).
- Usar `pathlib.Path` en vez de concatenar strings con `"./..."`.
- Diferencia clave de modos:
  - `"r"`: solo lectura (falla si no existe).
  - `"w"`: escritura (CREA o BORRA todo el contenido previo!).
  - `"a"`: append (agrega al final sin borrar lo existente).
  - `"x"`: creación exclusiva (falla con FileExistsError si ya existe).
  - `"r+"`: lectura + escritura sin truncar el archivo.

Documentación oficial (Python 3.14):
- Archivos: https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files
- pathlib:  https://docs.python.org/3/library/pathlib.html
"""

import tempfile
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
SAMPLE_FILE = BASE_DIR / "sample_notes.txt"

print("=== 1. Lectura segura línea por línea (bajo consumo de memoria) ===")
with SAMPLE_FILE.open(mode="r", encoding="utf-8") as file:
    for line_num, line in enumerate(file, start=1):
        print(f"  [{line_num}] {line.rstrip()}")

print("¿Archivo cerrado tras salir del `with`?:", file.closed)

print("\n=== 2. Lectura rápida con pathlib.Path.read_text() ===")
full_text = SAMPLE_FILE.read_text(encoding="utf-8")
print(f"Total de caracteres leídos: {len(full_text)}")

print("\n=== 3. Escritura (`w`), anexado (`a`) y creación exclusiva (`x`) ===")
# Usamos un directorio temporal para no ensuciar ni destruir archivos del repositorio
with tempfile.TemporaryDirectory() as tmp_dir:
    demo_file = Path(tmp_dir) / "notas.txt"

    # Modo "w": crea el archivo (o sobreescribe si existía)
    with demo_file.open(mode="w", encoding="utf-8") as f:
        f.write("Primera línea escrita con modo 'w'\n")
        f.write("Segunda línea\n")

    # Modo "a": agrega al final sin borrar lo anterior
    with demo_file.open(mode="a", encoding="utf-8") as f:
        f.write("Tercera línea agregada con modo 'a'\n")

    print("Contenido final de notas.txt:")
    print(demo_file.read_text(encoding="utf-8").rstrip())

    # Modo "x": protege contra sobreescritura accidental
    try:
        with demo_file.open(mode="x", encoding="utf-8") as f:
            f.write("Esto no debería escribirse")
    except FileExistsError:
        print("\nModo 'x' evitó pisar el archivo existente (FileExistsError).")
