# Python Intermedio — Guía de Estudio y Referencia (Python 3.14)

Repositorio refactorizado como **fuente de verdad y guía de estudio** alineada con la [documentación oficial de Python 3.14](https://docs.python.org/3/). Incluye lecciones autocontenidas por tema, dos proyectos completos con separación de responsabilidades y tests unitarios con `unittest`.

---

## Requisitos y configuración

* **Python:** `3.14+`
* **Gestor de entorno:** [`uv`](https://docs.astral.sh/uv/)
* **Dependencia externa:** `matplotlib` (usada únicamente en el proyecto de Población Mundial)

```bash
uv sync
```

---

## Estructura del proyecto

```text
python-intermedio/
├── lessons/                          # Lecciones ordenadas por tema (ejecutables)
│   ├── 01_sets/                      # Conjuntos, CRUD, operaciones y frozenset
│   ├── 02_comprehensions/            # List, dict & set comprehensions + zip(strict=True)
│   ├── 03_functions_and_scope/       # def, type hints, /, *, NamedTuple y regla LEGB
│   ├── 04_functional_programming/    # lambdas, HOF, map, inmutabilidad, filter y reduce
│   ├── 05_modules_and_packages/      # stdlib moderna (datetime UTC, pathlib, Counter) y paquetes
│   ├── 06_iterators_and_errors/      # iter/next, yield, excepciones, PEP 758 (3.14)
│   └── 07_files_and_csv/             # pathlib.Path, with open(utf-8), csv.DictReader/DictWriter
├── projects/
│   ├── rock_paper_scissors/          # Proyecto 1: Piedra, Papel o Tijera (StrEnum + dataclass)
│   └── world_population/             # Proyecto 2: Análisis y gráficos PNG de población mundial
└── tests/                            # Tests unitarios con unittest (stdlib)
```

---

## Índice de lecciones

Cada script es ejecutable directamente con `uv run python <ruta>` y enlaza a su sección de la documentación oficial:

### 01. Conjuntos (`sets`)
* `lessons/01_sets/01_sets_basics.py` — Creación, `set()` vs `{}`, deduplicación con `dict.fromkeys()` y `frozenset`.
* `lessons/01_sets/02_sets_crud.py` — Pertenencia `O(1)`, `add`, `update`, `remove` vs `discard`, `pop` y `clear`.
* `lessons/01_sets/03_sets_operations.py` — Unión (`|`), intersección (`&`), diferencia (`-`), diferencia simétrica (`^`), subconjuntos y disjuntos.

### 02. Comprehensions
* `lessons/02_comprehensions/01_list_comprehensions.py` — Transformaciones, filtros (`if`), condicionales (`if/else`) y matrices aplanadas.
* `lessons/02_comprehensions/02_dict_and_set_comprehensions.py` — Dict/set comprehensions, `.items()` y `zip(..., strict=True)`.

### 03. Funciones y Scope
* `lessons/03_functions_and_scope/01_functions_and_params.py` — Type hints modernos, parámetros `/` y `*`, `*args`/`**kwargs` y cómo evitar defaults mutables.
* `lessons/03_functions_and_scope/02_return_and_unpacking.py` — Tuplas, desempaquetado con `*` y `typing.NamedTuple`.
* `lessons/03_functions_and_scope/03_scope_legb.py` — Regla **LEGB** (Local, Enclosing con `nonlocal`, Global y Built-in).

### 04. Programación Funcional e Inmutabilidad
* `lessons/04_functional_programming/01_lambdas_and_hof.py` — `def` vs `lambda` (PEP 8), `Callable`, closures y `sorted(..., key=...)`.
* `lessons/04_functional_programming/02_map_and_immutability.py` — `map()`, comprehensions, operador merge `item | {...}` y `copy.deepcopy()`.
* `lessons/04_functional_programming/03_filter.py` — `filter()` en números, diccionarios y limpieza con `filter(None, ...)`.
* `lessons/04_functional_programming/04_reduce.py` — `functools.reduce(..., initial=)` (Python 3.14), `operator`, `sum()` y `math.prod()`.

### 05. Módulos y Paquetes
* `lessons/05_modules_and_packages/01_stdlib_essentials.py` — `sys`, `re` (raw strings), `datetime.now(UTC)`, `Counter`, `defaultdict` y `pathlib.Path`.
* `lessons/05_modules_and_packages/02_packages_demo.py` — Creación de paquetes con `__init__.py` y `__all__` (`demo_pkg/`).

### 06. Iteradores, Generadores y Excepciones
* `lessons/06_iterators_and_errors/01_iterators_and_generators.py` — `iter()`, `next()`, `StopIteration`, defaults en `next()`, `yield` y generadores.
* `lessons/06_iterators_and_errors/02_exceptions_and_raise.py` — Excepciones built-in, `assert` (y aviso de `python -O`), `raise` y clases propias.
* `lessons/06_iterators_and_errors/03_try_except_patterns.py` — `try/except/else/finally`, sintaxis **PEP 758 (Python 3.14)** `except ValueError, ZeroDivisionError:` y `raise ... from err`.

### 07. Archivos y CSV
* `lessons/07_files_and_csv/01_read_write_files.py` — `pathlib.Path`, `with open(..., encoding="utf-8")` y modos `r`, `w`, `a`, `x`.
* `lessons/07_files_and_csv/02_csv_reader_and_dictreader.py` — `csv.DictReader`, `newline=""`, `csv.DictWriter` y por qué no consumir un `zip` dos veces.

---

## Proyectos

### 1. Piedra, Papel o Tijera (`projects/rock_paper_scissors`)
Lógica de juego desacoplada (`game.py`) de la interfaz de consola (`__main__.py`), usando `StrEnum`, `dataclass` y tabla de reglas.

```bash
uv run python -m projects.rock_paper_scissors
```

### 2. Analizador de Población Mundial (`projects/world_population`)
Carga tipada de `world_population.csv` (234 países, 1970–2022) con `csv.DictReader` + generación de gráficos PNG con `matplotlib` (backend `Agg`, compatible con Linux/WSL sin entorno gráfico).

```bash
# Modo menú interactivo
uv run python -m projects.world_population

# Modo directo por CLI (guarda los PNG en projects/world_population/output/)
uv run python -m projects.world_population --country Argentina
uv run python -m projects.world_population --continent "South America"
uv run python -m projects.world_population --top 10
```

---

## Tests unitarios

Ejecutá toda la suite de tests (usa `unittest` de la librería estándar):

```bash
uv run python -m unittest discover -s tests -v
```

---

## Referencias oficiales (Python 3.14)
* [Tutorial oficial de Python 3](https://docs.python.org/3/tutorial/index.html)
* [Novedades de Python 3.14](https://docs.python.org/3/whatsnew/3.14.html)
* [Referencia de la Librería Estándar](https://docs.python.org/3/library/index.html)
* [PEP 8 — Guía de estilo para código Python](https://peps.python.org/pep-0008/)
