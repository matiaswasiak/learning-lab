"""
Lección 03.3 — Alcance de variables (Regla LEGB).

Cuando Python busca un nombre de variable, sigue siempre el orden **LEGB**:
1. **L**ocal: dentro de la función actual.
2. **E**nclosing: en funciones contenedoras (closures).
3. **G**lobal: a nivel del módulo.
4. **B**uilt-in: nombres integrados de Python (`len`, `sum`, `print`, etc.).

Buena práctica: preferir pasar valores como parámetros y devolver resultados con `return`
antes que mutar estado con `global`.

Documentación oficial (Python 3.14):
- https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces
"""

price = 100  # Scope Global (G)


def demonstrate_local_shadowing() -> int:
    # Esta asignación crea una variable LOCAL distinta; NO modifica la `price` global.
    price = 200  # Scope Local (L)
    result = price + 10
    print(f"[local] price={price}, result={result}")
    return result


def make_counter(start: int = 0):
    """Ejemplo de scope Enclosing (E) usando `nonlocal` en un closure."""
    count = start

    def next_value() -> int:
        nonlocal count  # Permite reasignar la variable del scope contenedor
        count += 1
        return count

    return next_value


if __name__ == "__main__":
    print("=== 1. Local vs Global (shadowing) ===")
    print("[global antes] price =", price)
    computed = demonstrate_local_shadowing()
    print("[global después] price =", price, "(intacta) | retorno =", computed)

    print("\n=== 2. Enclosing scope y `nonlocal` ===")
    counter = make_counter(start=10)
    print("Llamadas al closure:", counter(), counter(), counter())

    print("\n=== 3. Built-in scope (B) ===")
    # `len` viene de `builtins`; nunca crees variables llamadas `len`, `list`, `dict`, `sum`.
    print("len([1, 2, 3]) =", len([1, 2, 3]))
