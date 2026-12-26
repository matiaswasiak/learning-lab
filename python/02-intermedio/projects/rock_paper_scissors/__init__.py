"""Proyecto 1: Piedra, Papel o Tijera con lógica desacoplada y tipada."""

from .game import (
    Choice,
    RoundOutcome,
    RoundResult,
    Scoreboard,
    evaluate_round,
    parse_choice,
    play_round,
)

__all__ = [
    "Choice",
    "RoundOutcome",
    "RoundResult",
    "Scoreboard",
    "evaluate_round",
    "parse_choice",
    "play_round",
]
