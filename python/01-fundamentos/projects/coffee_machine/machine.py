"""Lógica de la Máquina de Café con persistencia segura mediante `pathlib.Path`."""

from pathlib import Path

MENU_CAFES: dict[str, str] = {
    "1": "Espresso",
    "2": "Cappuccino",
    "3": "Latte",
    "4": "Americano",
}

DEFAULT_HISTORY_PATH = Path(__file__).resolve().parent / "pedidos.txt"


class CoffeeMachine:
    def __init__(self, history_path: Path = DEFAULT_HISTORY_PATH) -> None:
        self.history_path = Path(history_path)

    def order_coffee(self, option_key: str) -> str:
        key = option_key.strip()
        if key not in MENU_CAFES:
            valid = ", ".join(MENU_CAFES)
            raise ValueError(f"Opción inválida: {option_key!r}. Elegí entre: {valid}.")

        coffee = MENU_CAFES[key]
        self.history_path.parent.mkdir(parents=True, exist_ok=True)
        with self.history_path.open(mode="a", encoding="utf-8") as archivo:
            archivo.write(f"{coffee}\n")
        return coffee

    def get_history(self) -> list[str]:
        if not self.history_path.exists():
            return []
        with self.history_path.open(mode="r", encoding="utf-8") as archivo:
            return [line.strip() for line in archivo if line.strip()]
