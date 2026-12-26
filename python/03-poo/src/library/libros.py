"""
Modelos de libros aplicando los pilares de POO en Python 3.14:
- Abstracción: `abc.ABC` + `@abstractmethod` y `typing.Protocol` (tipado estructural).
- Encapsulación: atributos privados con `@property` y validación en setters.
- Herencia y Polimorfismo: `LibroFisico` y `LibroElectronico` implementan `calcular_duracion()`.
- Constructores alternativos: `@classmethod` (`crear_no_disponible`, `from_dict`).

Documentación oficial (Python 3.14):
- Clases:   https://docs.python.org/3/tutorial/classes.html
- abc:      https://docs.python.org/3/library/abc.html
- Protocol: https://docs.python.org/3/library/typing.html#typing.Protocol
"""

from abc import ABC, abstractmethod
from enum import StrEnum
from typing import Any, Protocol

from library.exceptions import LibroNoDisponibleError, TituloInvalidoError


class LibroProtocol(Protocol):
    """Contrato estructural (duck typing estático) para cualquier recurso prestable."""

    titulo: str

    def prestar(self) -> str: ...
    def devolver(self) -> str: ...
    def calcular_duracion(self) -> int: ...


class TipoLicencia(StrEnum):
    MENSUAL = "mensual"
    ANUAL = "anual"
    ILIMITADO = "ilimitado"

    @classmethod
    def parse(cls, raw: str) -> "TipoLicencia":
        aliases = {
            "mensual": cls.MENSUAL,
            "monthly": cls.MENSUAL,
            "anual": cls.ANUAL,
            "annual": cls.ANUAL,
            "ilimitado": cls.ILIMITADO,
            "unlimited": cls.ILIMITADO,
        }
        normalized = raw.strip().lower()
        if normalized not in aliases:
            valid = ", ".join(item.value for item in cls)
            raise ValueError(f"Duración de licencia inválida: {raw!r}. Válidas: {valid}.")
        return aliases[normalized]


class Libro(ABC):
    """Clase base abstracta para libros de la biblioteca."""

    def __init__(
        self,
        titulo: str,
        autor: str,
        isbn: str,
        disponible: bool = True,
        veces_prestado: int = 0,
    ) -> None:
        if not titulo.strip():
            raise TituloInvalidoError("El título del libro no puede estar vacío.")
        self.titulo = titulo.strip()
        self.autor = autor.strip()
        self.__isbn = isbn.strip()
        self.__disponible = disponible
        self.__veces_prestado = 0
        self.veces_prestado = veces_prestado

    def __str__(self) -> str:
        estado = "Disponible" if self.__disponible else "Prestado"
        return f"{self.titulo} — {self.autor} [{estado}]"

    @property
    def isbn(self) -> str:
        return self.__isbn

    @property
    def disponible(self) -> bool:
        return self.__disponible

    @property
    def veces_prestado(self) -> int:
        return self.__veces_prestado

    @veces_prestado.setter
    def veces_prestado(self, valor: int) -> None:
        if valor < 0:
            raise ValueError("El valor de veces_prestado no puede ser negativo.")
        self.__veces_prestado = valor

    @property
    def es_popular(self) -> bool:
        return self.__veces_prestado >= 5

    @property
    def descripcion_completa(self) -> str:
        return f"{self.titulo} por {self.autor} (ISBN: {self.__isbn})"

    def prestar(self) -> str:
        if not self.__disponible:
            raise LibroNoDisponibleError(
                f"El libro '{self.titulo}' no está disponible para préstamo."
            )
        self.__disponible = False
        self.__veces_prestado += 1
        return (
            f"'{self.titulo}' prestado exitosamente "
            f"(duración: {self.calcular_duracion()} días, total préstamos: {self.__veces_prestado})."
        )

    def devolver(self) -> str:
        self.__disponible = True
        return f"'{self.titulo}' devuelto y disponible nuevamente."

    @abstractmethod
    def calcular_duracion(self) -> int:
        """Devuelve la duración máxima del préstamo en días."""

    def to_dict(self) -> dict[str, Any]:
        return {
            "tipo": "fisico",
            "titulo": self.titulo,
            "autor": self.autor,
            "isbn": self.__isbn,
            "disponible": self.__disponible,
            "veces_prestado": self.__veces_prestado,
        }

    @classmethod
    def from_dict(cls, data: dict[str, Any]) -> "Libro":
        """Reconstruye el subtipo correcto (`LibroFisico` o `LibroElectronico`) desde JSON."""
        tipo = data.get("tipo", "fisico")
        if tipo == "electronico":
            return LibroElectronico(
                titulo=data["titulo"],
                autor=data["autor"],
                isbn=data["isbn"],
                duracion=data.get("duracion", "mensual"),
                disponible=data.get("disponible", True),
                veces_prestado=data.get("veces_prestado", 0),
            )
        return LibroFisico(
            titulo=data["titulo"],
            autor=data["autor"],
            isbn=data["isbn"],
            disponible=data.get("disponible", True),
            veces_prestado=data.get("veces_prestado", 0),
        )


class LibroFisico(Libro):
    """Libro impreso con préstamo estándar de 14 días."""

    @classmethod
    def crear_no_disponible(cls, titulo: str, autor: str, isbn: str) -> "LibroFisico":
        return cls(titulo=titulo, autor=autor, isbn=isbn, disponible=False)

    def calcular_duracion(self) -> int:
        return 14


class LibroElectronico(Libro):
    """Libro digital cuya duración depende del tipo de licencia."""

    _DURACIONES_DIAS: dict[TipoLicencia, int] = {
        TipoLicencia.MENSUAL: 30,
        TipoLicencia.ANUAL: 365,
        TipoLicencia.ILIMITADO: 365 * 100,
    }

    def __init__(
        self,
        titulo: str,
        autor: str,
        isbn: str,
        duracion: str | TipoLicencia,
        disponible: bool = True,
        veces_prestado: int = 0,
    ) -> None:
        super().__init__(titulo, autor, isbn, disponible, veces_prestado)
        self.__duracion = (
            duracion if isinstance(duracion, TipoLicencia) else TipoLicencia.parse(duracion)
        )

    @property
    def duracion(self) -> TipoLicencia:
        return self.__duracion

    def calcular_duracion(self) -> int:
        return self._DURACIONES_DIAS[self.__duracion]

    def to_dict(self) -> dict[str, Any]:
        return super().to_dict() | {
            "tipo": "electronico",
            "duracion": self.__duracion.value,
        }
