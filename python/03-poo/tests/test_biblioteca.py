"""Tests unitarios para el sistema de Biblioteca POO."""

from pathlib import Path
import tempfile
import unittest

from library import (
    Biblioteca,
    Estudiante,
    Libro,
    LibroElectronico,
    LibroFisico,
    LibroNoDisponibleError,
    LimitePrestamosError,
    PersistenciaJSON,
    Profesor,
    TipoLicencia,
    TituloInvalidoError,
    UsuarioNoEncontradoError,
    crear_biblioteca_inicial,
)


class TestLibrosYPolimorfismo(unittest.TestCase):
    def test_libro_es_abstracto(self) -> None:
        with self.assertRaises(TypeError):
            Libro("X", "Y", "1234567890")  # type: ignore[abstract]

    def test_duracion_polimorfica_fisico_vs_electronico(self) -> None:
        fisico = LibroFisico("1984", "George Orwell", "9780451524935")
        mensual = LibroElectronico("A", "B", "9780451524936", "mensual")
        anual = LibroElectronico("C", "D", "9780451524937", "ANNUAL")
        ilimitado = LibroElectronico("E", "F", "9780451524938", TipoLicencia.ILIMITADO)

        self.assertEqual(fisico.calcular_duracion(), 14)
        self.assertEqual(mensual.calcular_duracion(), 30)
        self.assertEqual(anual.calcular_duracion(), 365)
        self.assertEqual(ilimitado.calcular_duracion(), 36500)

    def test_licencia_invalida_lanza_value_error(self) -> None:
        with self.assertRaises(ValueError):
            LibroElectronico("A", "B", "9780451524936", "semanal")

    def test_veces_prestado_setter_y_popularidad(self) -> None:
        libro = LibroFisico("1984", "George Orwell", "9780451524935")
        libro.veces_prestado = 5
        self.assertTrue(libro.es_popular)

        with self.assertRaises(ValueError):
            libro.veces_prestado = -1

    def test_prestar_dos_veces_lanza_error(self) -> None:
        libro = LibroFisico("1984", "George Orwell", "9780451524935")
        libro.prestar()
        self.assertFalse(libro.disponible)
        with self.assertRaises(LibroNoDisponibleError):
            libro.prestar()

    def test_titulo_vacio_lanza_error(self) -> None:
        with self.assertRaises(TituloInvalidoError):
            LibroFisico("   ", "Autor", "9780451524935")


class TestUsuariosYBiblioteca(unittest.TestCase):
    def test_estudiante_respeta_limite_de_prestamos(self) -> None:
        est = Estudiante.desde_csv_linea("Luis, 21387128, Sistemas")
        est.solicitar_libro("Libro 1")
        est.solicitar_libro("Libro 2")
        est.solicitar_libro("Libro 3")

        with self.assertRaises(LimitePrestamosError):
            est.solicitar_libro("Libro 4")

    def test_profesor_no_tiene_limite(self) -> None:
        prof = Profesor("Felipe", "123456")
        for i in range(6):
            prof.solicitar_libro(f"Libro {i}")
        self.assertEqual(len(prof.libros_prestados), 6)

    def test_prestar_y_devolver_coordinado(self) -> None:
        bib = crear_biblioteca_inicial()
        bib.prestar_libro("1001234567", "1984")
        libro = bib.buscar_libro("1984", solo_disponibles=False)
        usuario = bib.buscar_usuario("1001234567")

        self.assertFalse(libro.disponible)
        self.assertIn("1984", usuario.libros_prestados)

        bib.devolver_libro("1001234567", "1984")
        self.assertTrue(libro.disponible)
        self.assertNotIn("1984", usuario.libros_prestados)

    def test_buscar_usuario_inexistente_lanza_error(self) -> None:
        bib = crear_biblioteca_inicial()
        with self.assertRaises(UsuarioNoEncontradoError):
            bib.buscar_usuario("99999999")

    def test_validar_isbn(self) -> None:
        self.assertTrue(Biblioteca.validar_isbn("978-0307474728"))
        self.assertTrue(Biblioteca.validar_isbn("0307474728"))
        self.assertFalse(Biblioteca.validar_isbn("12345"))

    def test_persistencia_json_preserva_subtipos_y_prestamos(self) -> None:
        bib = crear_biblioteca_inicial()
        bib.prestar_libro("1001234567", "Clean Code")

        with tempfile.TemporaryDirectory() as tmp_dir:
            store = PersistenciaJSON(Path(tmp_dir) / "estado.json")
            store.guardar_datos(bib)
            reloaded = store.cargar_datos()

        clean_code = reloaded.buscar_libro("Clean Code", solo_disponibles=False)
        self.assertIsInstance(clean_code, LibroElectronico)
        assert isinstance(clean_code, LibroElectronico)
        self.assertEqual(clean_code.duracion, TipoLicencia.ANUAL)
        self.assertFalse(clean_code.disponible)
        self.assertEqual(clean_code.veces_prestado, 1)

        ana = reloaded.buscar_usuario("1001234567")
        self.assertIsInstance(ana, Estudiante)
        self.assertEqual(ana.libros_prestados, ["Clean Code"])


if __name__ == "__main__":
    unittest.main()
