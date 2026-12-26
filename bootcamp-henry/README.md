# Track Bootcamp Full-Stack SoyHenry (2022 — Modernizado)

Registro académico del recorrido Full-Stack en **SoyHenry** (`Curso.Prep.Henry`, `FT-M1` a `FT-M4`) y del **Proyecto Final Individual de graduación (`PI-Pokemon`, 2022)**, refactorizado a estándares actuales de **Node.js 24** y sin arrastrar historiales ni archivos pesados de los forks originales.

## Módulos del track

| # | Módulo | Contenido | Tests |
|---|---|---|---|
| 01 | [`01-algoritmos-y-fundamentos`](./01-algoritmos-y-fundamentos/README.md) | Síntesis de `FT-M1`: recursión con memoización, LinkedList, BinarySearchTree, MergeSort y QuickSort con análisis Big-O | `node --test` |
| 02 | [`02-pi-pokemon`](./02-pi-pokemon/README.md) | **Proyecto Individual de Graduación (`PI-Pokemon`)**: arquitectura Full-Stack documentada + API REST completa (unificación PokéAPI + DB, relación N:M `Pokemon <-> Type`, filtros, ordenamiento, creación y paginación) | `node --test` |

## Comandos del track

```bash
cd bootcamp-henry
node --test "*/tests/*.test.js"
```
