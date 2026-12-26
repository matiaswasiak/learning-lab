"""Paquete `library`: sistema de gestión de biblioteca en POO (Python 3.14)."""

from library.biblioteca import Biblioteca
from library.datos import crear_biblioteca_inicial
from library.exceptions import (
    BibliotecaError,
    LibroNoDisponibleError,
    LimitePrestamosError,
    TituloInvalidoError,
    UsuarioNoEncontradoError,
)
from library.libros import Libro, LibroElectronico, LibroFisico, LibroProtocol, TipoLicencia
from library.persistencia import DEFAULT_STORAGE_PATH, PersistenciaJSON
from library.usuarios import Estudiante, Profesor, SolicitanteProtocol, Usuario

__all__ = [
    "DEFAULT_STORAGE_PATH",
    "Biblioteca",
    "BibliotecaError",
    "Estudiante",
    "Libro",
    "LibroElectronico",
    "LibroFisico",
    "LibroNoDisponibleError",
    "LibroProtocol",
    "LimitePrestamosError",
    "PersistenciaJSON",
    "Profesor",
    "SolicitanteProtocol",
    "TipoLicencia",
    "TituloInvalidoError",
    "Usuario",
    "UsuarioNoEncontradoError",
    "crear_biblioteca_inicial",
]
