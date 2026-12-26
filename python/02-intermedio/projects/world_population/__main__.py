"""
CLI del proyecto Población Mundial.

Formas de uso:
- Modo interactivo:
    uv run python -m projects.world_population
- Modo directo con flags:
    uv run python -m projects.world_population --country Argentina
    uv run python -m projects.world_population --continent "South America"
    uv run python -m projects.world_population --top 10
"""

import argparse
from pathlib import Path
import re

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
from .loader import CountryRecord, load_population_data

DEFAULT_OUTPUT_DIR = Path(__file__).resolve().parent / "output"


def _slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", text.strip().lower()).strip("_")


def handle_country(
    records: list[CountryRecord], query: str, output_dir: Path = DEFAULT_OUTPUT_DIR
) -> Path | None:
    country = find_country(records, query)
    if country is None:
        suggestions = suggest_countries(records, query)
        print(f"❌ No se encontró el país {query!r}.")
        if suggestions:
            print("   ¿Quisiste decir?:", ", ".join(suggestions))
        return None

    years, populations = get_country_series(country)
    print(f"\n🌍 {country.country} ({country.cca3}) — {country.continent}")
    print(f"   Capital: {country.capital} | Ranking mundial: #{country.rank}")
    print(
        f"   Población 2022: {country.latest_population:,} "
        f"({country.world_percentage}% del total mundial)"
    )

    out_path = output_dir / f"{_slugify(country.country)}_population.png"
    save_bar_chart(
        years,
        populations,
        title=f"Evolución poblacional: {country.country} (1970–2022)",
        output_path=out_path,
        xlabel="Año",
        ylabel="Habitantes",
    )
    print(f"✅ Gráfico guardado en: {out_path}")
    return out_path


def handle_continent(
    records: list[CountryRecord], continent: str, output_dir: Path = DEFAULT_OUTPUT_DIR
) -> Path | None:
    subset = filter_by_continent(records, continent)
    if not subset:
        available = ", ".join(list_continents(records))
        print(f"❌ Continente inválido: {continent!r}. Opciones: {available}")
        return None

    labels, values = get_world_percentage_breakdown(subset, top_n=8)
    canonical_name = subset[0].continent
    out_path = output_dir / f"{_slugify(canonical_name)}_share.png"
    save_pie_chart(
        labels,
        values,
        title=f"Participación poblacional mundial — {canonical_name} (2022)",
        output_path=out_path,
    )
    print(f"✅ Gráfico guardado en: {out_path} ({len(subset)} países analizados)")
    return out_path


def handle_top(
    records: list[CountryRecord], limit: int = 10, output_dir: Path = DEFAULT_OUTPUT_DIR
) -> Path:
    top = get_top_countries(records, year=2022, limit=limit)
    labels = [r.country for r in top]
    values = [r.latest_population for r in top]

    print(f"\n🏆 Top {limit} países más poblados (2022):")
    for idx, rec in enumerate(top, start=1):
        print(f"  {idx:>2}. {rec.country:<18} {rec.latest_population:>14,} ({rec.world_percentage}%)")

    out_path = output_dir / f"top_{limit}_countries_2022.png"
    save_bar_chart(
        labels,
        values,
        title=f"Top {limit} países más poblados del mundo (2022)",
        output_path=out_path,
        xlabel="País",
        ylabel="Habitantes",
    )
    print(f"✅ Gráfico guardado en: {out_path}")
    return out_path


def run_interactive(records: list[CountryRecord], output_dir: Path = DEFAULT_OUTPUT_DIR) -> None:
    print("\n🌎 ANALIZADOR DE POBLACIÓN MUNDIAL")
    print(f"Dataset cargado: {len(records)} países/territorios.\n")
    print("Elegí una opción:")
    print("  1. Evolución histórica de un país (gráfico de barras)")
    print("  2. Participación mundial por continente (gráfico de torta)")
    print("  3. Top 10 países más poblados en 2022 (gráfico de barras)")

    try:
        option = input("\nOpción (1/2/3): ").strip()
    except KeyboardInterrupt, EOFError:
        print("\nSaliendo...")
        return

    if option == "1":
        query = input("Escribí el país o código ISO (ej. Argentina, ARG, Colombia): ")
        handle_country(records, query, output_dir)
    elif option == "2":
        continents = list_continents(records)
        print("Continentes disponibles:", ", ".join(continents))
        continent = input("Elegí un continente (ej. South America): ")
        handle_continent(records, continent, output_dir)
    elif option == "3":
        handle_top(records, limit=10, output_dir=output_dir)
    else:
        print("❌ Opción no válida.")


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(
        prog="python -m projects.world_population",
        description="Analiza y grafica datos de población mundial (1970-2022).",
    )
    parser.add_argument("--country", help="Nombre o código ISO-3 de un país (ej. Argentina, ARG)")
    parser.add_argument("--continent", help="Continente para gráfico de torta (ej. 'South America')")
    parser.add_argument("--top", type=int, help="Genera ranking de los N países más poblados (2022)")
    args = parser.parse_args(argv)

    records = load_population_data()

    if args.country:
        handle_country(records, args.country)
    elif args.continent:
        handle_continent(records, args.continent)
    elif args.top:
        handle_top(records, limit=max(1, min(args.top, 25)))
    else:
        run_interactive(records)


if __name__ == "__main__":
    main()
