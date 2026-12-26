import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  InMemoryRepository,
  groupByKey,
  pluck,
  type Entity,
} from '../lessons/01_genericos_y_constraints.ts';
import {
  applyTaskPatch,
  buildEndpoint,
  deepFreeze,
  type Task,
} from '../lessons/02_utility_y_mapped_types.ts';

interface Book extends Entity {
  title: string;
  category: 'clean-code' | 'systems';
}

describe('02-tipado-avanzado-y-genericos', () => {
  it('soporta pluck, groupByKey y aislamiento por copia en InMemoryRepository', () => {
    const repo = new InMemoryRepository<Book>([
      { id: 'b1', title: 'DDIA', category: 'systems' },
      { id: 'b2', title: 'Refactoring', category: 'clean-code' },
    ]);

    const titles = pluck(repo.findAll(), 'title');
    assert.deepEqual(titles, ['DDIA', 'Refactoring']);

    const grouped = groupByKey(repo.findAll(), 'category');
    assert.equal(grouped.get('systems')?.length, 1);
    assert.equal(grouped.get('clean-code')?.length, 1);

    // Mutar el objeto retornado no debe corromper el estado interno
    const fetched = repo.findById('b1');
    assert.ok(fetched);
    fetched.title = 'Mutado';
    assert.equal(repo.findById('b1')?.title, 'DDIA');

    assert.equal(repo.delete('b2'), true);
    assert.equal(repo.delete('inexistente'), false);
  });

  it('congela recursivamente con deepFreeze y aplica patches tipados', () => {
    const cfg = deepFreeze({ api: { retries: 2 }, tags: ['ts', 'node'] });
    assert.equal(Object.isFrozen(cfg), true);
    assert.equal(Object.isFrozen(cfg.api), true);
    assert.equal(Object.isFrozen(cfg.tags), true);

    const task: Task = {
      id: 't1',
      title: 'Estudiar genéricos',
      completed: false,
      priority: 'medium',
      createdAt: '2026-01-01T00:00:00Z',
    };
    const patched = applyTaskPatch(task, { completed: true, priority: 'high' });
    assert.equal(patched.completed, true);
    assert.equal(patched.priority, 'high');
    assert.equal(task.completed, false);

    assert.equal(buildEndpoint('POST', 'v1', '/tasks'), 'POST /api/v1/tasks');
  });
});
