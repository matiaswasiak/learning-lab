import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { addGoal, removeGoal, toggleGoal } from '../projects/goal-tracker/store.js';
import { GuessGameEngine } from '../projects/guess-number-game/engine.js';

describe('03-react-native-expo', () => {
  it('converge por búsqueda binaria en GuessGameEngine y detecta pistas falsas', () => {
    const secret = 73;
    const game = new GuessGameEngine(secret, { min: 1, max: 99 });

    // Si miente diciendo 'lower' cuando 73 > 50, debe rechazarlo
    assert.throws(() => game.giveHint('lower'), /Don't lie/);

    while (!game.isWon) {
      const hint = secret < game.currentGuess ? 'lower' : 'greater';
      game.giveHint(hint);
    }

    assert.equal(game.isWon, true);
    assert.equal(game.currentGuess, secret);
    assert.ok(game.rounds.length <= 7); // ceil(log2(99)) = 7
  });

  it('gestiona objetivos inmutables en Goal Tracker', () => {
    assert.throws(() => addGoal([], '   '), /no puede estar vacío/);
    let goals = addGoal([], 'Dominar Fabric y TurboModules');
    assert.equal(goals.length, 1);

    const id = goals[0].id;
    goals = toggleGoal(goals, id);
    assert.equal(goals[0].done, true);

    goals = removeGoal(goals, id);
    assert.equal(goals.length, 0);
  });
});
