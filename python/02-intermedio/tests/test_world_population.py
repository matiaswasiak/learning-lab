"""Tests unitarios para el proyecto de Población Mundial (CSV, analytics y gráficos)."""

from pathlib import Path
import tempfile
import unittest

from projects.world_population.analytics import (
    filter_by_continent,
    find_country,
    get_country_series,
    get_top_countries,
    get_world_percentage_breakdown,
    list_continents,
    suggest_countries,
)
from projects.world_population.charts import save_bar_chart, save_pie_chart
from projects.world_population.loader import (
    DEFAULT_CSV_PATH,
    POPULATION_YEARS,
    load_population_data,
)


class TestWorldPopulation(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.records = load_population_data(DEFAULT_CSV_PATH)

    def test_load_population_data_reads_all_countries(self) -> None:
        self.assertEqual(len(self.records), 234)
        self.assertGreater(self.records[0].latest_population, 0)

    def test_load_population_data_raises_for_missing_file(self) -> None:
        with self.assertRaises(FileNotFoundError):
            load_population_data(Path("/tmp/nonexistent_population_file.csv"))

    def test_find_country_by_name_and_iso_code(self) -> None:
        by_name = find_country(self.records, "argentina")
        by_code = find_country(self.records, "ARG")
        self.assertIsNotNone(by_name)
        self.assertEqual(by_name, by_code)
        assert by_name is not None
        self.assertEqual(by_name.capital, "Buenos Aires")

    def test_suggest_countries_handles_partial_matches(self) -> None:
        suggestions = suggest_countries(self.records, "arg")
        self.assertIn("Argentina", suggestions)

    def test_get_country_series_is_chronological(self) -> None:
        argentina = find_country(self.records, "Argentina")
        assert argentina is not None
        years, populations = get_country_series(argentina)
        self.assertEqual(years, [str(y) for y in POPULATION_YEARS])
        self.assertEqual(len(populations), len(POPULATION_YEARS))
        self.assertGreater(populations[-1], populations[0])

    def test_continent_filtering_and_breakdown(self) -> None:
        continents = list_continents(self.records)
        self.assertIn("South America", continents)

        south_america = filter_by_continent(self.records, "south america")
        self.assertGreaterEqual(len(south_america), 12)

        labels, values = get_world_percentage_breakdown(south_america, top_n=5)
        self.assertEqual(len(labels), len(values))
        self.assertIn("Brazil", labels)
        self.assertIn("Otros", labels)

    def test_get_top_countries_returns_descending_order(self) -> None:
        top_5 = get_top_countries(self.records, year=2022, limit=5)
        self.assertEqual(len(top_5), 5)
        populations = [r.latest_population for r in top_5]
        self.assertEqual(populations, sorted(populations, reverse=True))

    def test_get_top_countries_invalid_year_raises(self) -> None:
        with self.assertRaises(ValueError):
            get_top_countries(self.records, year=1999)

    def test_charts_generate_valid_png_files(self) -> None:
        with tempfile.TemporaryDirectory() as tmp_dir:
            bar_path = save_bar_chart(
                ["1970", "2022"],
                [23_842_803, 45_510_318],
                title="Test Bar",
                output_path=Path(tmp_dir) / "bar.png",
            )
            pie_path = save_pie_chart(
                ["Argentina", "Brazil"],
                [0.57, 2.7],
                title="Test Pie",
                output_path=Path(tmp_dir) / "pie.png",
            )
            self.assertTrue(bar_path.exists())
            self.assertTrue(pie_path.exists())
            # Verificar firma mágica PNG (\x89PNG)
            self.assertTrue(bar_path.read_bytes().startswith(b"\x89PNG"))
            self.assertTrue(pie_path.read_bytes().startswith(b"\x89PNG"))


if __name__ == "__main__":
    unittest.main()
