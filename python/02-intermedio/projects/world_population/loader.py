"""
Carga tipada del dataset de Población Mundial usando `csv.DictReader` y `pathlib.Path`.

Documentación oficial (Python 3.14):
- csv.DictReader: https://docs.python.org/3/library/csv.html#csv.DictReader
- dataclasses:    https://docs.python.org/3/library/dataclasses.html
"""

import csv
from dataclasses import dataclass
from pathlib import Path

POPULATION_YEARS: tuple[int, ...] = (1970, 1980, 1990, 2000, 2010, 2015, 2020, 2022)
DEFAULT_CSV_PATH: Path = Path(__file__).resolve().parent / "data" / "world_population.csv"


@dataclass(frozen=True, slots=True)
class CountryRecord:
    rank: int
    cca3: str
    country: str
    capital: str
    continent: str
    population_by_year: dict[int, int]
    area_km2: float
    density: float
    growth_rate: float
    world_percentage: float

    @property
    def latest_population(self) -> int:
        return self.population_by_year[2022]


def _parse_row(row: dict[str, str]) -> CountryRecord:
    population_by_year = {
        year: int(row[f"{year} Population"]) for year in POPULATION_YEARS
    }
    return CountryRecord(
        rank=int(row["Rank"]),
        cca3=row["CCA3"].strip(),
        country=row["Country"].strip(),
        capital=row["Capital"].strip(),
        continent=row["Continent"].strip(),
        population_by_year=population_by_year,
        area_km2=float(row["Area (km²)"]),
        density=float(row["Density (per km²)"]),
        growth_rate=float(row["Growth Rate"]),
        world_percentage=float(row["World Population Percentage"]),
    )


def load_population_data(csv_path: Path = DEFAULT_CSV_PATH) -> list[CountryRecord]:
    """Lee el CSV y devuelve una lista de `CountryRecord` inmutables y tipados."""
    if not csv_path.exists():
        raise FileNotFoundError(f"No se encontró el archivo CSV en: {csv_path}")

    with csv_path.open(mode="r", encoding="utf-8", newline="") as csvfile:
        reader = csv.DictReader(csvfile)
        return [_parse_row(row) for row in reader]
