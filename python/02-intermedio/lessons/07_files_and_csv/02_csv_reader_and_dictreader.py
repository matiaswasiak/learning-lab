"""
Lección 07.2 — Lectura y escritura de CSV con `csv.reader`, `csv.DictReader` y `csv.DictWriter`.

Reglas clave de la documentación oficial de `csv`:
1. Abrir siempre el archivo con `newline=""` y `encoding="utf-8"` para que el módulo `csv`
   maneje correctamente los saltos de línea entre sistemas operativos.
2. Preferir `csv.DictReader` cuando el CSV tiene encabezados: convierte cada fila directamente
   en un diccionario `{columna: valor}` sin necesidad de hacer `zip(header, row)` a mano.
3. Trampa común del curso: si hacés `iterable = zip(header, row)` y antes del dict hacés
   `print(list(iterable))`, el iterador `zip` se AGOTA y el diccionario queda vacío (`{}`)!

Documentación oficial (Python 3.14):
- https://docs.python.org/3/library/csv.html
"""

import csv
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
CSV_PATH = PROJECT_ROOT / "projects" / "world_population" / "data" / "world_population.csv"


def read_with_dict_reader(path: Path) -> list[dict[str, str]]:
    """Forma idiomática y segura de cargar un CSV con encabezados."""
    with path.open(mode="r", encoding="utf-8", newline="") as csvfile:
        return list(csv.DictReader(csvfile))


def read_with_reader_and_zip(path: Path) -> list[dict[str, str]]:
    """Equivalente manual con `csv.reader` + `zip(..., strict=True)` (sin agotar el zip)."""
    with path.open(mode="r", encoding="utf-8", newline="") as csvfile:
        reader = csv.reader(csvfile)
        header = next(reader)
        return [dict(zip(header, row, strict=True)) for row in reader]


if __name__ == "__main__":
    print("=== 1. Lectura idiomática con csv.DictReader ===")
    rows = read_with_dict_reader(CSV_PATH)
    print(f"Países cargados: {len(rows)}")
    print("Primer país:", rows[0]["Country"], "| Población 2022:", rows[0]["2022 Population"])

    print("\n=== 2. Verificación: DictReader == reader + zip ===")
    manual_rows = read_with_reader_and_zip(CSV_PATH)
    assert rows[0] == manual_rows[0]
    print("Coinciden exactamente:", rows[0]["Country"], "==", manual_rows[0]["Country"])

    print("\n=== 3. Escritura de CSV con csv.DictWriter ===")
    south_america = [
        {"Country": r["Country"], "Capital": r["Capital"], "2022 Population": r["2022 Population"]}
        for r in rows
        if r["Continent"] == "South America"
    ]

    with tempfile.TemporaryDirectory() as tmp_dir:
        out_path = Path(tmp_dir) / "south_america.csv"
        fieldnames = ["Country", "Capital", "2022 Population"]

        with out_path.open(mode="w", encoding="utf-8", newline="") as csvfile:
            writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(south_america)

        preview = out_path.read_text(encoding="utf-8").splitlines()[:5]
        print("Primeras líneas generadas con DictWriter:")
        for line in preview:
            print(" ", line)
