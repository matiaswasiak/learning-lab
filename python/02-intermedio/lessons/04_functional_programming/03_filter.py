"""
Lección 04.3 — `filter()` en números y listas de diccionarios.

`filter(predicado, iterable)` devuelve un **iterador** con los elementos para los cuales
`predicado(elemento)` es verdadero (truthy). Nunca modifica el iterable original.

Documentación oficial (Python 3.14):
- https://docs.python.org/3/library/functions.html#filter
"""

print("=== 1. Filtrar números pares ===")
numbers = [1, 2, 3, 4, 5, 6]
evens_filter = list(filter(lambda x: x % 2 == 0, numbers))
evens_comp = [x for x in numbers if x % 2 == 0]
print("Original:      ", numbers)
print("Con filter():  ", evens_filter)
print("Comprehension: ", evens_comp)

print("\n=== 2. Filtrar una lista de diccionarios ===")
matches = [
    {
        "home_team": "Bolivia",
        "away_team": "Uruguay",
        "home_team_score": 3,
        "away_team_score": 1,
        "home_team_result": "Win",
    },
    {
        "home_team": "Brazil",
        "away_team": "Mexico",
        "home_team_score": 1,
        "away_team_score": 1,
        "home_team_result": "Draw",
    },
    {
        "home_team": "Ecuador",
        "away_team": "Venezuela",
        "home_team_score": 5,
        "away_team_score": 0,
        "home_team_result": "Win",
    },
]

home_wins = list(filter(lambda match: match["home_team_result"] == "Win", matches))
print(f"Total de partidos: {len(matches)} | Victorias locales: {len(home_wins)}")
for match in home_wins:
    print(
        f"  - {match['home_team']} {match['home_team_score']} - "
        f"{match['away_team_score']} {match['away_team']}"
    )

print("\n=== 3. `filter(None, iterable)`: elimina valores falsy ===")
raw_inputs = ["Argentina", "", None, "Chile", "   ".strip(), "Uruguay"]
clean_inputs = list(filter(None, raw_inputs))
print("Sin valores vacíos/None:", clean_inputs)
