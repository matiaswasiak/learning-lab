"""Tests unitarios para `TaskManager`."""

import unittest

from projects.task_manager import TaskManager


class TestTaskManager(unittest.TestCase):
    def test_add_edit_and_remove_tasks(self) -> None:
        manager = TaskManager()
        manager.add("  Estudiar Python  ")
        manager.add("Entrenar sentadilla")
        self.assertEqual(manager.tasks, ("Estudiar Python", "Entrenar sentadilla"))

        manager.edit(0, "Estudiar Python 3.14")
        self.assertEqual(manager.tasks[0], "Estudiar Python 3.14")

        removed = manager.remove(1)
        self.assertEqual(removed, "Entrenar sentadilla")
        self.assertEqual(manager.tasks, ("Estudiar Python 3.14",))

    def test_rejects_empty_descriptions_and_bad_indices(self) -> None:
        manager = TaskManager(["Tarea 1"])
        with self.assertRaises(ValueError):
            manager.add("   ")
        with self.assertRaises(ValueError):
            manager.edit(0, "")
        with self.assertRaises(IndexError):
            manager.remove(5)


if __name__ == "__main__":
    unittest.main()
