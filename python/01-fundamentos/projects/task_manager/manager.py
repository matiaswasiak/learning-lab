"""Lógica de negocio del Gestor de Tareas (pura y testeable)."""


class TaskManager:
    def __init__(self, initial_tasks: list[str] | None = None) -> None:
        self._tasks: list[str] = list(initial_tasks or [])

    @property
    def tasks(self) -> tuple[str, ...]:
        """Devuelve una vista inmutable de las tareas pendientes."""
        return tuple(self._tasks)

    def add(self, description: str) -> str:
        clean = description.strip()
        if not clean:
            raise ValueError("La descripción de la tarea no puede estar vacía.")
        self._tasks.append(clean)
        return clean

    def edit(self, index: int, new_description: str) -> str:
        self._validate_index(index)
        clean = new_description.strip()
        if not clean:
            raise ValueError("La nueva descripción no puede estar vacía.")
        self._tasks[index] = clean
        return clean

    def remove(self, index: int) -> str:
        self._validate_index(index)
        return self._tasks.pop(index)

    def _validate_index(self, index: int) -> None:
        if not (0 <= index < len(self._tasks)):
            raise IndexError(f"Índice de tarea fuera de rango: {index + 1}.")
