"""Jerarquía de excepciones de dominio para el sistema de Biblioteca."""


class BibliotecaError(Exception):
    """Excepción base para cualquier error de negocio de la biblioteca."""


class TituloInvalidoError(BibliotecaError):
    """El título del libro es vacío o inválido."""


class LibroNoDisponibleError(BibliotecaError):
    """El libro no existe o ya se encuentra prestado."""


class LimitePrestamosError(BibliotecaError):
    """El usuario alcanzó su límite máximo de préstamos simultáneos."""


class UsuarioNoEncontradoError(BibliotecaError):
    """No existe un usuario registrado con la cédula indicada."""
