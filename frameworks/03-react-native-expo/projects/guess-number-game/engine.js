/**
 * Proyecto Guess Number Game — Motor puro de `RNGame` con búsqueda binaria y anti-trampa.
 */

export class GuessGameEngine {
  #secret;
  #min;
  #max;
  #currentGuess;
  #rounds = [];

  constructor(secretNumber, { min = 1, max = 99 } = {}) {
    if (!Number.isInteger(secretNumber) || secretNumber < min || secretNumber > max) {
      throw new RangeError(`El número secreto debe ser un entero entre ${min} y ${max}.`);
    }
    this.#secret = secretNumber;
    this.#min = min;
    this.#max = max;
    this.#currentGuess = Math.floor((min + max) / 2);
    this.#rounds.push(this.#currentGuess);
  }

  get currentGuess() {
    return this.#currentGuess;
  }

  get rounds() {
    return [...this.#rounds];
  }

  get isWon() {
    return this.#currentGuess === this.#secret;
  }

  // direction: 'lower' (el secreto es menor que currentGuess) | 'greater' (es mayor)
  giveHint(direction) {
    if (this.isWon) {
      return { won: true, guess: this.#currentGuess };
    }

    if (
      (direction === 'lower' && this.#secret > this.#currentGuess) ||
      (direction === 'greater' && this.#secret < this.#currentGuess)
    ) {
      throw new Error("Don't lie! La pista contradice el número secreto.");
    }

    if (direction === 'lower') {
      this.#max = this.#currentGuess - 1;
    } else if (direction === 'greater') {
      this.#min = this.#currentGuess + 1;
    } else {
      throw new TypeError('direction debe ser "lower" o "greater".');
    }

    this.#currentGuess = Math.floor((this.#min + this.#max) / 2);
    this.#rounds.push(this.#currentGuess);
    return { won: this.isWon, guess: this.#currentGuess };
  }
}
