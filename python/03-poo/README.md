# 03 — Programación Orientada a Objetos en Python (Python 3.14)

Proyecto práctico **Sistema de Biblioteca** diseñado como guía de referencia para los pilares de POO en Python moderno, alineado con la [documentación oficial de clases](https://docs.python.org/3/tutorial/classes.html) y [`abc`](https://docs.python.org/3/library/abc.html) / [`typing.Protocol`](https://docs.python.org/3/library/typing.html#typing.Protocol).

## Conceptos aplicados

| Pilar / Patrón | Dónde verlo en el código |
|---|---|
| **Abstracción (`ABC` + `@abstractmethod`)** | `Libro` en `src/library/libros.py` y `Usuario` en `src/library/usuarios.py` |
| **Tipado estructural (`Protocol`)** | `LibroProtocol` y `SolicitanteProtocol` |
| **Encapsulación (`@property` + setters validados)** | `isbn`, `disponible`, `veces_prestado`, `es_popular`, `descripcion_completa` |
| **Herencia y Polimorfismo** | `LibroFisico` vs `LibroElectronico` (`calcular_duracion()`), `Estudiante` vs `Profesor` (`solicitar_libro()`) |
| **`@classmethod` (constructores alternativos)** | `LibroFisico.crear_no_disponible()`, `Libro.from_dict()`, `Estudiante.desde_csv_linea()` |
| **`@staticmethod`** | `Biblioteca.validar_isbn()`, `Usuario.verificar_formato_numerico_cedula()` |
| **Excepciones de dominio** | `BibliotecaError`, `LibroNoDisponibleError`, `LimitePrestamosError`, `UsuarioNoEncontradoError`, `TituloInvalidoError` |
| **Persistencia polimórfica en JSON** | `PersistenciaJSON` en `src/library/persistencia.py` (`pathlib.Path` + `datetime.now(UTC)`) |

## Cómo ejecutar

```bash
cd python/03-poo
uv sync

# Demostración automática de todos los pilares de POO
uv run python -m library --demo

# Consola interactiva de la biblioteca
uv run python -m library

# Ejecutar suite de tests unitarios
uv run python -m unittest discover -s tests -v
```
