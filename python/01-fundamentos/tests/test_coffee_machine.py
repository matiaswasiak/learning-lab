"""Tests unitarios para `CoffeeMachine`."""

from pathlib import Path
import tempfile
import unittest

from projects.coffee_machine import CoffeeMachine


class TestCoffeeMachine(unittest.TestCase):
    def test_orders_persist_in_utf8_history(self) -> None:
        with tempfile.TemporaryDirectory() as tmp_dir:
            machine = CoffeeMachine(Path(tmp_dir) / "pedidos.txt")
            self.assertEqual(machine.get_history(), [])

            self.assertEqual(machine.order_coffee("1"), "Espresso")
            self.assertEqual(machine.order_coffee("3"), "Latte")
            self.assertEqual(machine.get_history(), ["Espresso", "Latte"])

    def test_invalid_option_raises_value_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmp_dir:
            machine = CoffeeMachine(Path(tmp_dir) / "pedidos.txt")
            with self.assertRaises(ValueError):
                machine.order_coffee("99")


if __name__ == "__main__":
    unittest.main()
