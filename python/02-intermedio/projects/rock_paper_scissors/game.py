"""
Lógica de dominio del juego Piedra, Papel o Tijera.

Separar la lógica pura de `input()`/`print()` permite:
- Probar todas las reglas con tests unitarios determinísticos.
- Reutilizar el motor en una CLI, una web o un bot sin reescribir reglas.

Conceptos aplicados (Python 3.14):
- `enum.StrEnum` para opciones válidas seguras en tiempo de tipado.
- `dataclasses.dataclass` para el estado del marcador y resultado de ronda.
- Tabla de reglas (`dict[Choice, Choice]`) en vez de `if/elif` anidados.
"""

from dataclasses import dataclass
from enum import StrEnum
import random


class Choice(StrEnum):
    PIEDRA = "piedra"
    PAPEL = "papel"
    TIJERA = "tijera"


class RoundOutcome(StrEnum):
    USER_WIN = "user_win"
    COMPUTER_WIN = "computer_win"
    DRAW = "draw"


# Clave vence al valor: piedra -> tijera, papel -> piedra, tijera -> papel
WINNING_RULES: dict[Choice, Choice] = {
    Choice.PIEDRA: Choice.TIJERA,
    Choice.PAPEL: Choice.PIEDRA,
    Choice.TIJERA: Choice.PAPEL,
}

ACTION_DESCRIPTIONS: dict[tuple[Choice, Choice], str] = {
    (Choice.PIEDRA, Choice.TIJERA): "Piedra aplasta a Tijera",
    (Choice.PAPEL, Choice.PIEDRA): "Papel envuelve a Piedra",
    (Choice.TIJERA, Choice.PAPEL): "Tijera corta a Papel",
}


@dataclass(frozen=True, slots=True)
class RoundResult:
    user_choice: Choice
    computer_choice: Choice
    outcome: RoundOutcome
    reason: str


@dataclass(slots=True)
class Scoreboard:
    target_wins: int = 2
    user_wins: int = 0
    computer_wins: int = 0
    rounds_played: int = 0

    @property
    def is_finished(self) -> bool:
        return self.winner is not None

    @property
    def winner(self) -> str | None:
        if self.user_wins >= self.target_wins:
            return "user"
        if self.computer_wins >= self.target_wins:
            return "computer"
        return None


def parse_choice(raw: str) -> Choice:
    """Convierte texto del usuario a `Choice` o lanza `ValueError` si es inválido."""
    normalized = raw.strip().lower()
    try:
        return Choice(normalized)
    except ValueError as err:
        valid = ", ".join(c.value for c in Choice)
        raise ValueError(f"Opción inválida: {raw!r}. Elegí entre: {valid}.") from err


def choose_computer_option(rng: random.Random | None = None) -> Choice:
    """Elige una opción aleatoria (acepta `rng` inyectable para tests)."""
    generator = rng or random
    return generator.choice(tuple(Choice))


def evaluate_round(user_choice: Choice, computer_choice: Choice) -> RoundResult:
    """Determina el ganador de una ronda sin mutar estado."""
    if user_choice is computer_choice:
        return RoundResult(
            user_choice=user_choice,
            computer_choice=computer_choice,
            outcome=RoundOutcome.DRAW,
            reason="Empate en esta ronda",
        )

    if WINNING_RULES[user_choice] is computer_choice:
        return RoundResult(
            user_choice=user_choice,
            computer_choice=computer_choice,
            outcome=RoundOutcome.USER_WIN,
            reason=ACTION_DESCRIPTIONS[(user_choice, computer_choice)],
        )

    return RoundResult(
        user_choice=user_choice,
        computer_choice=computer_choice,
        outcome=RoundOutcome.COMPUTER_WIN,
        reason=ACTION_DESCRIPTIONS[(computer_choice, user_choice)],
    )


def play_round(
    scoreboard: Scoreboard,
    user_choice: Choice,
    computer_choice: Choice,
) -> RoundResult:
    """Evalúa una ronda y actualiza el `Scoreboard`."""
    result = evaluate_round(user_choice, computer_choice)
    scoreboard.rounds_played += 1

    if result.outcome is RoundOutcome.USER_WIN:
        scoreboard.user_wins += 1
    elif result.outcome is RoundOutcome.COMPUTER_WIN:
        scoreboard.computer_wins += 1

    return result
