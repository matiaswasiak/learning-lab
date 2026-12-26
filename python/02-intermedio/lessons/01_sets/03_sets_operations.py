"""
Lección 01.3 — Operaciones matemáticas con conjuntos.

Python soporta tanto métodos (`union`, `intersection`, ...) como operadores (`|`, `&`, `-`, `^`).
Diferencia clave:
- Los operadores (`|`, `&`, `-`, `^`) exigen que ambos operandos sean sets.
- Los métodos (`.union()`, `.intersection()`, ...) aceptan cualquier iterable.

Documentación oficial (Python 3.14):
- https://docs.python.org/3/library/stdtypes.html#frozenset.union
"""

set_a: set[str] = {"col", "mex", "bol"}
set_b: set[str] = {"per", "bol"}

print("set_a:", set_a)
print("set_b:", set_b)

print("\n=== 1. Unión (todos los elementos de ambos) ===")
print("set_a.union(set_b):", set_a.union(set_b))
print("set_a | set_b:     ", set_a | set_b)

print("\n=== 2. Intersección (solo los que están en ambos) ===")
print("set_a.intersection(set_b):", set_a.intersection(set_b))
print("set_a & set_b:            ", set_a & set_b)

print("\n=== 3. Diferencia (en A pero NO en B) ===")
print("set_a.difference(set_b):", set_a.difference(set_b))
print("set_a - set_b:          ", set_a - set_b)
print("set_b - set_a:          ", set_b - set_a)

print("\n=== 4. Diferencia simétrica (en A o en B, pero NO en ambos) ===")
print("set_a.symmetric_difference(set_b):", set_a.symmetric_difference(set_b))
print("set_a ^ set_b:                    ", set_a ^ set_b)

print("\n=== 5. Relaciones entre conjuntos ===")
sub = {"bol"}
disjoint = {"arg", "chl"}
print("sub <= set_a (issubset):    ", sub <= set_a, "|", sub.issubset(set_a))
print("set_a >= sub (issuperset):  ", set_a >= sub, "|", set_a.issuperset(sub))
print("set_a.isdisjoint(disjoint): ", set_a.isdisjoint(disjoint))
