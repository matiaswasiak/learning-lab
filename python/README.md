# Track Python 3.14 (`python/`)

Consolidación y modernización de 3 cursos de Python (`fundamentos_py`, `python-intermedio`, `poo_py`) alineados con **Python 3.14**, entornos aislados con **`uv`**, type hints modernos (`X | None`, `list[str]`) y **30 tests con `unittest`**.

## Cursos del track

| # | Curso | Temas clave | Proyectos incluidos | Tests |
|---|---|---|---|---|
| 01 | [`01-fundamentos`](./01-fundamentos/README.md) | Sintaxis, tipos, walrus `:=`, `match/case`, bucles, funciones, archivos (`pathlib`) y manejo de errores | **Gestor de Tareas**, **Máquina de Café** | `unittest` (4) |
| 02 | [`02-intermedio`](./02-intermedio/README.md) | Sets, comprehensions, LEGB, `map`/`filter`/`reduce`, stdlib, iteradores/generadores, PEP 758, CSV | **Piedra, Papel o Tijera**, **Población Mundial (CSV + matplotlib)** | `unittest` (14) |
| 03 | [`03-poo`](./03-poo/README.md) | Clases, `@property`, herencia, polimorfismo, `ABC`, `Protocol`, `@classmethod`/`@staticmethod`, persistencia JSON | **Sistema de Biblioteca POO** | `unittest` (12) |

## Correr todos los tests del track

```bash
cd python/01-fundamentos && uv sync && uv run python -m unittest discover -s tests -v
cd ../02-intermedio && uv sync && uv run python -m unittest discover -s tests -v
cd ../03-poo && uv sync && uv run python -m unittest discover -s tests -v
```

## Referencias oficiales

* [Python 3.14 Official Documentation](https://docs.python.org/3/)
* [`uv` Python Package Manager](https://docs.astral.sh/uv/)
