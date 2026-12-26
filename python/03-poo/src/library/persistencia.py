"""Persistencia de la biblioteca en JSON usando `pathlib.Path` y `datetime.now(UTC)`."""

from datetime import UTC, datetime
import json
from pathlib import Path

from library.biblioteca import Biblioteca
from library.libros import Libro
from library.usuarios import Usuario

DEFAULT_STORAGE_PATH = Path(__file__).resolve().parents[2] / "data" / "biblioteca_seed.json"


class PersistenciaJSON:
    def __init__(self, archivo: Path = DEFAULT_STORAGE_PATH) -> None:
        self.archivo = Path(archivo)

    def guardar_datos(self, biblioteca: Biblioteca) -> Path:
        self.archivo.parent.mkdir(parents=True, exist_ok=True)
        datos = {
            "nombre": biblioteca.nombre,
            "usuarios": [usuario.to_dict() for usuario in biblioteca.usuarios],
            "libros": [libro.to_dict() for libro in biblioteca.libros],
            "fecha_guardado": datetime.now(UTC).isoformat(timespec="seconds"),
        }
        with self.archivo.open(mode="w", encoding="utf-8") as f:
            json.dump(datos, f, indent=2, ensure_ascii=False)
        return self.archivo

    def cargar_datos(self) -> Biblioteca:
        if not self.archivo.exists():
            raise FileNotFoundError(f"No se encontró el archivo de datos: {self.archivo}")

        with self.archivo.open(mode="r", encoding="utf-8") as f:
            datos = json.load(f)

        libros = [Libro.from_dict(item) for item in datos.get("libros", [])]
        usuarios = [Usuario.from_dict(item) for item in datos.get("usuarios", [])]
        return Biblioteca(nombre=datos["nombre"], libros=libros, usuarios=usuarios)
