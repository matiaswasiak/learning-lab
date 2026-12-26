"""Interfaz de consola para jugar con `uv run python -m projects.rock_paper_scissors`."""

from .game import (
    Choice,
    RoundOutcome,
    Scoreboard,
    choose_computer_option,
    parse_choice,
    play_round,
)

EMOJIS: dict[Choice, str] = {
    Choice.PIEDRA: "🪨",
    Choice.PAPEL: "📄",
    Choice.TIJERA: "✂️",
}


def run_cli(target_wins: int = 2) -> None:
    scoreboard = Scoreboard(target_wins=target_wins)

    print("\n🎮 PIEDRA, PAPEL O TIJERA")
    print(f"Gana el primero en llegar a {target_wins} puntos. Escribí 'salir' para terminar.\n")

    while not scoreboard.is_finished:
        print("=" * 38)
        print(
            f"Ronda {scoreboard.rounds_played + 1} | "
            f"Tú: {scoreboard.user_wins} - Computadora: {scoreboard.computer_wins}"
        )
        print("=" * 38)

        try:
            raw = input("Elegí piedra, papel o tijera: ")
        except KeyboardInterrupt, EOFError:
            print("\nPartida cancelada. ¡Hasta la próxima!")
            return

        if raw.strip().lower() in {"salir", "q", "exit"}:
            print("Partida finalizada por el usuario.")
            return

        try:
            user_choice = parse_choice(raw)
        except ValueError as err:
            print(f"❌ {err}\n")
            continue

        computer_choice = choose_computer_option()
        result = play_round(scoreboard, user_choice, computer_choice)

        print(f"  Tú:          {EMOJIS[user_choice]} {user_choice.capitalize()}")
        print(f"  Computadora: {EMOJIS[computer_choice]} {computer_choice.capitalize()}")
        print(f"  -> {result.reason}")

        if result.outcome is RoundOutcome.USER_WIN:
            print("  🎉 ¡Punto para vos!\n")
        elif result.outcome is RoundOutcome.COMPUTER_WIN:
            print("  🤖 Punto para la computadora.\n")
        else:
            print("  🤝 Empate.\n")

    print("=" * 38)
    if scoreboard.winner == "user":
        print(f"🏆 ¡Ganaste la partida {scoreboard.user_wins}-{scoreboard.computer_wins}!")
    else:
        print(f"💻 Ganó la computadora {scoreboard.computer_wins}-{scoreboard.user_wins}.")
    print("=" * 38)


if __name__ == "__main__":
    run_cli()
