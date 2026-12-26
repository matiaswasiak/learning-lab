"""
Lección 05.1 — Módulos esenciales de la Librería Estándar de Python 3.14.

Reemplaza prácticas viejas (`time.localtime` / `time.asctime`) por las recomendadas hoy
(`datetime` timezone-aware con `UTC`, `pathlib.Path`, `re`, `collections`, `sys`).

Documentación oficial (Python 3.14):
- sys:         https://docs.python.org/3/library/sys.html
- re:          https://docs.python.org/3/library/re.html
- datetime:    https://docs.python.org/3/library/datetime.html
- collections: https://docs.python.org/3/library/collections.html
- pathlib:     https://docs.python.org/3/library/pathlib.html
"""

import re
import sys
from collections import Counter, defaultdict
from datetime import UTC, datetime
from pathlib import Path

print("=== 1. sys (intérprete y rutas de importación) ===")
print("Versión de Python:", sys.version.split()[0])
print("Primeras 3 rutas de sys.path:", sys.path[:3])

print("\n=== 2. re (expresiones regulares) ===")
text = "Mi teléfono es 123 123 123, el código del país es 54 y mi número favorito es 13"
# Usar raw strings `r"..."` siempre en regex para evitar escapes ambiguos
digits = re.findall(r"\d+", text)
print("Números encontrados:", digits)

print("\n=== 3. datetime con zona horaria UTC (en vez de time.asctime) ===")
now_utc = datetime.now(UTC)
print("ISO-8601 UTC:", now_utc.isoformat(timespec="seconds"))
print("Timestamp:   ", int(now_utc.timestamp()))

print("\n=== 4. collections: Counter y defaultdict ===")
numbers = [1, 1, 2, 1, 2, 1, 4, 5, 3, 3, 21]
freq = Counter(numbers)
print("Frecuencias:", freq)
print("Top 2 más repetidos:", freq.most_common(2))

# Agrupar elementos sin comprobar si la clave ya existe
grouped: defaultdict[str, list[str]] = defaultdict(list)
for country, continent in [("Argentina", "SA"), ("Chile", "SA"), ("España", "EU")]:
    grouped[continent].append(country)
print("Agrupados con defaultdict:", dict(grouped))

print("\n=== 5. pathlib.Path (rutas multiplataforma) ===")
current_file = Path(__file__).resolve()
print("Archivo actual:", current_file.name)
print("Carpeta padre: ", current_file.parent.name)
