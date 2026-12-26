"""Tests unitarios para el proyecto Piedra, Papel o Tijera."""

import random
import unittest

from projects.rock_paper_scissors.game import (
    Choice,
    RoundOutcome,
    Scoreboard,
    choose_computer_option,
    evaluate_round,
    parse_choice,
    play_round,
)


class TestRockPaperScissors(unittest.TestCase):
    def test_parse_choice_normalizes_whitespace_and_case(self) -> None:
        self.assertEqual(parse_choice("  PIEDRA "), Choice.PIEDRA)
        self.assertEqual(parse_choice("Papel"), Choice.PAPEL)
        self.assertEqual(parse_choice("tijera"), Choice.TIJERA)

    def test_parse_choice_rejects_invalid_input(self) -> None:
        with self.assertRaises(ValueError):
            parse_choice("lagarto")

    def test_evaluate_round_all_winning_combinations(self) -> None:
        cases = [
            (Choice.PIEDRA, Choice.TIJERA, RoundOutcome.USER_WIN),
            (Choice.PAPEL, Choice.PIEDRA, RoundOutcome.USER_WIN),
            (Choice.TIJERA, Choice.PAPEL, RoundOutcome.USER_WIN),
            (Choice.PIEDRA, Choice.PAPEL, RoundOutcome.COMPUTER_WIN),
            (Choice.PAPEL, Choice.TIJERA, RoundOutcome.COMPUTER_WIN),
            (Choice.TIJERA, Choice.PIEDRA, RoundOutcome.COMPUTER_WIN),
            (Choice.PIEDRA, Choice.PIEDRA, RoundOutcome.DRAW),
        ]
        for user, computer, expected in cases:
            with self.subTest(user=user, computer=computer):
                result = evaluate_round(user, computer)
                self.assertEqual(result.outcome, expected)

    def test_scoreboard_tracks_wins_and_detects_winner(self) -> None:
        board = Scoreboard(target_wins=2)
        self.assertFalse(board.is_finished)
        self.assertIsNone(board.winner)

        play_round(board, Choice.PIEDRA, Choice.PIEDRA)
        self.assertEqual((board.user_wins, board.computer_wins, board.rounds_played), (0, 0, 1))

        play_round(board, Choice.PIEDRA, Choice.TIJERA)
        self.assertEqual(board.user_wins, 1)
        self.assertFalse(board.is_finished)

        play_round(board, Choice.PAPEL, Choice.PIEDRA)
        self.assertEqual(board.user_wins, 2)
        self.assertTrue(board.is_finished)
        self.assertEqual(board.winner, "user")

    def test_choose_computer_option_is_deterministic_with_seeded_rng(self) -> None:
        rng_a = random.Random(123)
        rng_b = random.Random(123)
        self.assertEqual(choose_computer_option(rng_a), choose_computer_option(rng_b))


if __name__ == "__main__":
    unittest.main()
