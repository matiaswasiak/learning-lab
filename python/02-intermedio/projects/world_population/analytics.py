"""Funciones puras de consulta, filtrado y agregación sobre `CountryRecord`."""

from collections.abc import Sequence

from .loader import POPULATION_YEARS, CountryRecord


def find_country(records: Sequence[CountryRecord], query: str) -> CountryRecord | None:
    """Busca un país por nombre o código ISO-3 (`CCA3`), sin distinguir mayúsculas."""
    normalized = query.strip().casefold()
    if not normalized:
        return None

    for record in records:
        if record.country.casefold() == normalized or record.cca3.casefold() == normalized:
            return record
    return None


def suggest_countries(
    records: Sequence[CountryRecord], query: str, limit: int = 5
) -> list[str]:
    """Sugiere países cuyo nombre contiene el texto buscado."""
    normalized = query.strip().casefold()
    if not normalized:
        return []
    matches = [r.country for r in records if normalized in r.country.casefold()]
    return matches[:limit]


def get_country_series(record: CountryRecord) -> tuple[list[str], list[int]]:
    """Devuelve `(años, poblaciones)` ordenados cronológicamente de 1970 a 2022."""
    years = [str(year) for year in POPULATION_YEARS]
    populations = [record.population_by_year[year] for year in POPULATION_YEARS]
    return years, populations


def list_continents(records: Sequence[CountryRecord]) -> list[str]:
    """Devuelve la lista ordenada de continentes únicos presentes en el dataset."""
    return sorted({r.continent for r in records})


def filter_by_continent(
    records: Sequence[CountryRecord], continent: str
) -> list[CountryRecord]:
    """Filtra todos los países de un continente (case-insensitive)."""
    target = continent.strip().casefold()
    return [r for r in records if r.continent.casefold() == target]


def get_top_countries(
    records: Sequence[CountryRecord], year: int = 2022, limit: int = 10
) -> list[CountryRecord]:
    """Devuelve los `limit` países más poblados en el año indicado."""
    if year not in POPULATION_YEARS:
        raise ValueError(f"Año inválido: {year}. Disponibles: {POPULATION_YEARS}")
    ordered = sorted(records, key=lambda r: r.population_by_year[year], reverse=True)
    return ordered[:limit]


def get_world_percentage_breakdown(
    records: Sequence[CountryRecord], top_n: int = 8
) -> tuple[list[str], list[float]]:
    """
    Devuelve `(etiquetas, porcentajes)` de los `top_n` países con mayor porcentaje
    poblacional del subconjunto dado, agrupando el resto en `'Otros'` para que el
    gráfico de torta sea legible.
    """
    ordered = sorted(records, key=lambda r: r.world_percentage, reverse=True)
    top = ordered[:top_n]
    others = ordered[top_n:]

    labels = [r.country for r in top]
    values = [r.world_percentage for r in top]

    others_total = round(sum(r.world_percentage for r in others), 2)
    if others_total > 0:
        labels.append("Otros")
        values.append(others_total)

    return labels, values
