"""
Modelos de usuarios (herencia, polimorfismo, `@classmethod` y `@staticmethod`).

Documentación oficial (Python 3.14):
- classmethod / staticmethod: https://docs.python.org/3/library/functions.html#classmethod
"""

from abc import ABC, abstractmethod
from typing import Any, Protocol

from library.exceptions import LimitePrestamosError, TituloInvalidoError


class SolicitanteProtocol(Protocol):
    def solicitar_libro(self, titulo: str) -> str: ...


class Usuario(ABC):
    """Clase base abstracta para miembros de la biblioteca."""

    def __init__(
        self,
        nombre: str,
        cedula: str,
        limite_libros: int | None,
        libros_prestados: list[str] | None = None,
    ) -> None:
        if not self.verificar_formato_numerico_cedula(cedula):
            raise ValueError(f"La cédula debe contener solo dígitos: {cedula!r}")
        self.nombre = nombre.strip()
        self.cedula = cedula.strip()
        self.limite_libros = limite_libros
        self.libros_prestados: list[str] = list(libros_prestados or [])

    @abstractmethod
    def solicitar_libro(self, titulo: str) -> str:
        """Registra un préstamo aplicando las reglas del tipo de usuario."""

    def devolver_libro(self, titulo: str) -> str:
        if titulo in self.libros_prestados:
            self.libros_prestados.remove(titulo)
            return f"Has devuelto el libro '{titulo}'."
        return f"El libro '{titulo}' no figura entre tus préstamos activos."

    @property
    def nombre_completo(self) -> str:
        return f"{self.nombre} ({self.cedula})"

    @staticmethod
    def verificar_formato_numerico_cedula(cedula: str) -> bool:
        cleaned = cedula.strip()
        return bool(cleaned) and cleaned.isdigit()

    def to_dict(self) -> dict[str, Any]:
        return {
            "tipo": "usuario",
            "nombre": self.nombre,
            "cedula": self.cedula,
            "libros_prestados": list(self.libros_prestados),
            "limite_libros": self.limite_libros,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> "Usuario":
        libros_prestados = list(data.get("libros_prestados", []))
        if data.get("tipo") == "estudiante" or "carrera" in data:
            return Estudiante(
                nombre=data["nombre"],
                cedula=data["cedula"],
                carrera=data["carrera"],
                libros_prestados=libros_prestados,
            )
        return Profesor(
            nombre=data["nombre"],
            cedula=data["cedula"],
            libros_prestados=libros_prestados,
        )


class Estudiante(Usuario):
    """Usuario estudiante con un límite máximo de 3 libros simultáneos."""

    LIMITE_DEFAULT = 3

    def __init__(
        self,
        nombre: str,
        cedula: str,
        carrera: str,
        libros_prestados: list[str] | None = None,
    ) -> None:
        super().__init__(nombre, cedula, self.LIMITE_DEFAULT, libros_prestados)
        self.carrera = carrera.strip()

    def solicitar_libro(self, titulo: str) -> str:
        clean_title = titulo.strip()
        if not clean_title:
            raise TituloInvalidoError("El título del libro no puede estar vacío.")
        if self.limite_libros is not None and len(self.libros_prestados) >= self.limite_libros:
            raise LimitePrestamosError(
                f"{self.nombre} alcanzó el límite máximo de {self.limite_libros} préstamos."
            )
        self.libros_prestados.append(clean_title)
        return f"Préstamo de '{clean_title}' autorizado para {self.nombre}."

    def to_dict(self) -> dict[str, Any]:
        return super().to_dict() | {
            "tipo": "estudiante",
            "carrera": self.carrera,
        }

    @classmethod
    def desde_csv_linea(cls, datos: str) -> "Estudiante":
        """Constructor alternativo a partir de una cadena `'Nombre,Cedula,Carrera'`."""
        partes = [p.strip() for p in datos.split(",")]
        if len(partes) != 3:
            raise ValueError("Se esperaba el formato 'Nombre,Cedula,Carrera'.")
        nombre, cedula, carrera = partes
        return cls(nombre=nombre, cedula=cedula, carrera=carrera)


class Profesor(Usuario):
    """Usuario profesor sin límite de préstamos simultáneos."""

    def __init__(
        self,
        nombre: str,
        cedula: str,
        libros_prestados: list[str] | None = None,
    ) -> None:
        super().__init__(nombre, cedula, None, libros_prestados)

    def solicitar_libro(self, titulo: str) -> str:
        clean_title = titulo.strip()
        if not clean_title:
            raise TituloInvalidoError("El título del libro no puede estar vacío.")
        self.libros_prestados.append(clean_title)
        return f"Préstamo de '{clean_title}' autorizado para Prof. {self.nombre}."

    def to_dict(self) -> dict[str, Any]:
        return super().to_dict() | {"tipo": "profesor"}
