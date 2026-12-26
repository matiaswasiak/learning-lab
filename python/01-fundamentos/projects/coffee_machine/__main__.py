"""CLI de la Máquina de Café (`uv run python -m projects.coffee_machine`)."""

from .machine import MENU_CAFES, CoffeeMachine


def main() -> None:
    machine = CoffeeMachine()

    while True:
        print("\n☕ BIENVENIDO A LA MÁQUINA DE CAFÉ")
        print("  1. Pedir un café")
        print("  2. Ver historial de pedidos")
        print("  3. Salir")

        try:
            option = input("Seleccioná una opción: ").strip()
        except KeyboardInterrupt, EOFError:
            print("\n¡Hasta luego!")
            break

        if option == "1":
            print("\nElegí tu café:")
            for key, name in MENU_CAFES.items():
                print(f"  {key}. {name}")
            choice = input("Opción: ")
            try:
                coffee = machine.order_coffee(choice)
                print(f"✅ Pediste un {coffee}. ¡Preparando tu café!")
            except ValueError as err:
                print(f"❌ {err}")
        elif option == "2":
            history = machine.get_history()
            if not history:
                print("Todavía no hay pedidos registrados.")
            else:
                print("\n--- Historial de pedidos ---")
                for idx, item in enumerate(history, start=1):
                    print(f"  {idx}. {item}")
        elif option == "3":
            print("¡Gracias por usar la máquina de café!")
            break
        else:
            print("❌ Opción inválida.")


if __name__ == "__main__":
    main()
