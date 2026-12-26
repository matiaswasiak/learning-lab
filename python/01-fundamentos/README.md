# 01 — Fundamentos de Python (Python 3.14)

Guía introductoria y proyectos base de Python moderno, alineada con el [Tutorial Oficial de Python 3](https://docs.python.org/3/tutorial/index.html) y [PEP 8](https://peps.python.org/pep-0008/).

## Índice de lecciones

* `lessons/01_basics/`
  * `01_syntax_and_variables.py` — Indentación, variables, PEP 8, asignación múltiple y swap.
  * `02_operators_and_walrus.py` — Aritméticos, asignación compuesta, walrus (`:=`), comparación encadenada y lógicos.
* `lessons/02_data_types/`
  * `01_numbers_booleans_none.py` — `int`, `float`, `complex`, truthiness y `is None`.
  * `02_strings_and_slicing.py` — f-strings, slicing, métodos y normalización `casefold()`.
  * `03_collections_overview.py` — `list`, `tuple`, `set` y `dict`.
* `lessons/03_control_flow/`
  * `01_conditionals_and_match.py` — `if / elif / else` y `match / case` estructural.
  * `02_loops_for_and_while.py` — `for`, `enumerate`, `range`, `while`, `break`, `continue` y `else`.
* `lessons/04_functions_and_modules/`
  * `01_functions_and_lambdas.py` — Parámetros vs argumentos, defaults y `lambda`.
  * `02_modules_basics.py` — Importación de módulos propios (`math_ops.py`).
* `lessons/05_errors_and_files/`
  * `01_try_except_and_files.py` — `try / except / finally` y archivos con `pathlib.Path` y `encoding="utf-8"`.

## Proyectos

```bash
cd python/01-fundamentos
uv sync

# Proyecto 1: Gestor de tareas
uv run python -m projects.task_manager

# Proyecto 2: Máquina de café con historial UTF-8
uv run python -m projects.coffee_machine

# Ejecutar tests unitarios
uv run python -m unittest discover -s tests -v
```
