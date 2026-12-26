"""CLI del Gestor de Tareas (`uv run python -m projects.task_manager`)."""

from .manager import TaskManager


def _show_tasks(manager: TaskManager) -> None:
    if not manager.tasks:
        print("No hay tareas registradas.")
        return
    print("\n--- Lista de Tareas ---")
    for i, task in enumerate(manager.tasks, start=1):
        print(f"  {i}. {task}")


def _prompt_index(manager: TaskManager, action: str) -> int | None:
    if not manager.tasks:
        print(f"No hay tareas para {action}.")
        return None
    _show_tasks(manager)
    raw = input(f"\nNúmero de tarea a {action}: ").strip()
    try:
        idx = int(raw) - 1
    except ValueError:
        print("❌ Debés ingresar un número entero.")
        return None
    if not (0 <= idx < len(manager.tasks)):
        print("❌ Número fuera de rango.")
        return None
    return idx


def main() -> None:
    manager = TaskManager()
    menu = {
        "1": "Ver tareas",
        "2": "Nueva tarea",
        "3": "Editar tarea",
        "4": "Eliminar tarea",
        "5": "Salir",
    }

    while True:
        print("\n=== GESTOR DE TAREAS ===")
        for key, label in menu.items():
            print(f"  {key}. {label}")

        try:
            option = input("Elegí una opción: ").strip()
        except KeyboardInterrupt, EOFError:
            print("\nCerrando...")
            break

        if option == "1":
            _show_tasks(manager)
        elif option == "2":
            desc = input("Descripción de la nueva tarea: ")
            try:
                added = manager.add(desc)
                print(f"✅ Tarea agregada: '{added}'")
            except ValueError as err:
                print(f"❌ {err}")
        elif option == "3":
            idx = _prompt_index(manager, "editar")
            if idx is not None:
                new_desc = input("Nueva descripción: ")
                try:
                    updated = manager.edit(idx, new_desc)
                    print(f"✅ Tarea actualizada: '{updated}'")
                except ValueError as err:
                    print(f"❌ {err}")
        elif option == "4":
            idx = _prompt_index(manager, "eliminar")
            if idx is not None:
                removed = manager.remove(idx)
                print(f"✅ Tarea eliminada: '{removed}'")
        elif option == "5":
            print("¡Hasta luego!")
            break
        else:
            print("❌ Opción no válida.")


if __name__ == "__main__":
    main()
