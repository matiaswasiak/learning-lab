"""Datos semilla iniciales para pruebas y demostraciones."""

from library.biblioteca import Biblioteca
from library.libros import LibroElectronico, LibroFisico, TipoLicencia
from library.usuarios import Estudiante, Profesor


def crear_biblioteca_inicial(nombre: str = "Learning Lab Biblioteca") -> Biblioteca:
    libros = [
        LibroFisico("Cien Años de Soledad", "Gabriel García Márquez", "9780307474728"),
        LibroFisico("El Principito", "Antoine de Saint-Exupéry", "9780156012195"),
        LibroFisico("1984", "George Orwell", "9780451524935"),
        LibroFisico("Meditations", "Marcus Aurelius", "9780140449334"),
        LibroElectronico(
            "Clean Code", "Robert C. Martin", "9780132350884", TipoLicencia.ANUAL
        ),
        LibroElectronico(
            "Fluent Python", "Luciano Ramalho", "9781492056355", TipoLicencia.ILIMITADO
        ),
    ]
    usuarios = [
        Profesor("Felipe", "12321312321"),
        Estudiante("Ana María López", "1001234567", "Ingeniería de Sistemas"),
        Estudiante("Carlos Andrés Ruiz", "1001234568", "Medicina"),
    ]
    return Biblioteca(nombre=nombre, libros=libros, usuarios=usuarios)
