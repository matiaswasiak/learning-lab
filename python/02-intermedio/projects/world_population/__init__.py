"""Proyecto 2: Análisis y visualización de Población Mundial (CSV + matplotlib)."""

from .analytics import (
    filter_by_continent,
    find_country,
    get_country_series,
    get_top_countries,
    get_world_percentage_breakdown,
    list_continents,
    suggest_countries,
)
from .charts import save_bar_chart, save_pie_chart
from .loader import DEFAULT_CSV_PATH, CountryRecord, load_population_data

__all__ = [
    "DEFAULT_CSV_PATH",
    "CountryRecord",
    "filter_by_continent",
    "find_country",
    "get_country_series",
    "get_top_countries",
    "get_world_percentage_breakdown",
    "list_continents",
    "load_population_data",
    "save_bar_chart",
    "save_pie_chart",
    "suggest_countries",
]
