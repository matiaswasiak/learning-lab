"""
Punto de entrada CLI del sistema de Biblioteca (`uv run python -m library`).

Uso:
- Modo demostración de pilares de POO (no interactivo):
    uv run python -m library --demo
- Modo interactivo (prestar / devolver / ver libros):
    uv run python -m library
"""

import argparse
from pathlib import Path
import tempfile

from library.biblioteca import Biblioteca
from library.datos import crear_biblioteca_inicial
from library.exceptions import BibliotecaError
from library.libros import LibroElectronico, LibroFisico, TipoLicencia
from library.persistencia import DEFAULT_STORAGE_PATH, PersistenciaJSON
from library.usuarios import Estudiante


def run_oop_demo() -> None:
    print("=== 1. Encapsulación, @property y @classmethod ===")
    libro = LibroFisico("100 Años de Soledad", "Gabriel García Márquez", "9780307474728")
    print("Libro:", libro.descripcion_completa)
    print(libro.prestar())
    print("¿Es popular (>=5 préstamos)?:", libro.es_popular)

    no_disp = LibroFisico.crear_no_disponible("Libro Reservado", "Autor", "9780156012195")
    print("Creado no disponible -> disponible:", no_disp.disponible)

    print("\n=== 2. Polimorfismo (calcular_duracion) ===")
    catalogo = [
        LibroFisico("Meditations", "Marcus Aurelius", "9780140449334"),
        LibroElectronico("Ego is the Enemy", "Ryan Holiday", "9781591847816", TipoLicencia.MENSUAL),
        LibroElectronico("Fluent Python", "Luciano Ramalho", "9781492056355", "unlimited"),
    ]
    for item in catalogo:
        print(f"  - {item.titulo}: préstamo de {item.calcular_duracion()} días")

    print("\n=== 3. Préstamo coordinado, @staticmethod y Persistencia JSON ===")
    bib = crear_biblioteca_inicial()
    print("ISBN válido (978-0307474728):", Biblioteca.validar_isbn("978-0307474728"))
    msg_u, msg_l = bib.prestar_libro("1001234567", "1984")
    print(" ", msg_u)
    print(" ", msg_l)

    est = Estudiante.desde_csv_linea("Luis, 21387128, Sistemas")
    bib.registrar_usuario(est)

    with tempfile.TemporaryDirectory() as tmp_dir:
        store = PersistenciaJSON(Path(tmp_dir) / "demo.json")
        store.guardar_datos(bib)
        reloaded = store.cargar_datos()
        print(
            f"JSON round-trip OK -> {len(reloaded.libros)} libros, "
            f"{len(reloaded.usuarios)} usuarios, "
            f"{len(reloaded.libros_disponibles)} disponibles."
        )


def run_interactive(storage_path: Path = DEFAULT_STORAGE_PATH) -> None:
    store = PersistenciaJSON(storage_path)
    biblioteca = store.cargar_datos() if storage_path.exists() else crear_biblioteca_inicial()

    print(f"\n📚 Bienvenido a {biblioteca.nombre}")
    while True:
        print("\n1. Ver libros disponibles | 2. Prestar libro | 3. Devolver libro | 4. Salir")
        try:
            opcion = input("Opción: ").strip()
        except KeyboardInterrupt, EOFError:
            print("\nSaliendo...")
            break

        if opcion == "1":
            for libro in biblioteca.libros_disponibles:
                print(f"  - {libro.descripcion_completa} ({libro.calcular_duracion()} días)")
        elif opcion == "2":
            cedula = input("Cédula del usuario (ej. 1001234567): ")
            titulo = input("Título del libro: ")
            try:
                msg_u, msg_l = biblioteca.prestar_libro(cedula, titulo)
                print(f"✅ {msg_u}\n   {msg_l}")
                store.guardar_datos(biblioteca)
            except BibliotecaError as err:
                print(f"❌ {err}")
        elif opcion == "3":
            cedula = input("Cédula del usuario: ")
            titulo = input("Título del libro a devolver: ")
            try:
                msg_u, msg_l = biblioteca.devolver_libro(cedula, titulo)
                print(f"✅ {msg_u}\n   {msg_l}")
                store.guardar_datos(biblioteca)
            except BibliotecaError as err:
                print(f"❌ {err}")
        elif opcion == "4":
            print("¡Hasta luego!")
            break
        else:
            print("❌ Opción inválida.")


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(prog="python -m library")
    parser.add_argument(
        "--demo",
        action="store_true",
        help="Ejecuta la demostración no interactiva de todos los pilares de POO.",
    )
    args = parser.parse_args(argv)

    if args.demo:
        run_oop_demo()
    else:
        run_interactive()


if __name__ == "__main__":
    main()
