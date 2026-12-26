"""Coordinador principal (`Biblioteca`) que gestiona libros, usuarios y préstamos."""

from library.exceptions import LibroNoDisponibleError, UsuarioNoEncontradoError
from library.libros import Libro
from library.usuarios import Usuario


class Biblioteca:
    def __init__(
        self,
        nombre: str,
        libros: list[Libro] | None = None,
        usuarios: list[Usuario] | None = None,
    ) -> None:
        self.nombre = nombre.strip()
        self.libros: list[Libro] = list(libros or [])
        self.usuarios: list[Usuario] = list(usuarios or [])

    @property
    def libros_disponibles(self) -> list[Libro]:
        return [libro for libro in self.libros if libro.disponible]

    def agregar_libro(self, libro: Libro) -> None:
        self.libros.append(libro)

    def registrar_usuario(self, usuario: Usuario) -> None:
        self.usuarios.append(usuario)

    def buscar_usuario(self, cedula: str) -> Usuario:
        target = cedula.strip()
        for usuario in self.usuarios:
            if usuario.cedula == target:
                return usuario
        raise UsuarioNoEncontradoError(
            f"El usuario con la cédula '{target}' no fue encontrado."
        )

    def buscar_libro(self, titulo: str, *, solo_disponibles: bool = True) -> Libro:
        target = titulo.strip().casefold()
        for libro in self.libros:
            if libro.titulo.casefold() == target:
                if not solo_disponibles or libro.disponible:
                    return libro
        raise LibroNoDisponibleError(
            f"El libro '{titulo}' no está disponible o no existe."
        )

    def prestar_libro(self, cedula: str, titulo: str) -> tuple[str, str]:
        """Coordina el préstamo validando usuario, límite y disponibilidad atómicamente."""
        usuario = self.buscar_usuario(cedula)
        libro = self.buscar_libro(titulo, solo_disponibles=True)
        # Validamos primero el límite del usuario antes de marcar el libro como prestado
        msg_usuario = usuario.solicitar_libro(libro.titulo)
        msg_libro = libro.prestar()
        return msg_usuario, msg_libro

    def devolver_libro(self, cedula: str, titulo: str) -> tuple[str, str]:
        """Registra la devolución tanto en el usuario como en el libro."""
        usuario = self.buscar_usuario(cedula)
        libro = self.buscar_libro(titulo, solo_disponibles=False)
        msg_usuario = usuario.devolver_libro(libro.titulo)
        msg_libro = libro.devolver()
        return msg_usuario, msg_libro

    @staticmethod
    def validar_isbn(isbn: str) -> bool:
        """Valida formato básico de ISBN-10 o ISBN-13 (solo dígitos ignorando guiones)."""
        digits = isbn.replace("-", "").strip()
        return digits.isdigit() and len(digits) in {10, 13}
