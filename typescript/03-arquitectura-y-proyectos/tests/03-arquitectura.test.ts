import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  PokemonInspector,
  StubHttpClient,
  withDeprecationNotice,
} from '../lessons/01_clases_di_y_adapters.ts';
import {
  ConflictError,
  NotFoundError,
  ValidationError,
} from '../projects/car-dealership/domain.ts';
import { CarDealershipService } from '../projects/car-dealership/service.ts';
import { MockPokedexAdapter } from '../projects/pokedex/adapter.ts';
import { PokedexService, extractPokemonNumber } from '../projects/pokedex/service.ts';

describe('03-arquitectura-y-proyectos', () => {
  it('inyecta HttpClient en PokemonInspector y envuelve avisos de deprecación', async () => {
    const stub = new StubHttpClient({
      'https://pokeapi.co/api/v2/pokemon/4': {
        id: 4,
        name: 'charmander',
        moves: [{ move: { name: 'ember' } }, { move: { name: 'scratch' } }],
      },
    });

    const inspector = new PokemonInspector(4, 'Charmander', stub);
    assert.deepEqual(await inspector.fetchMoveNames(), ['ember', 'scratch']);

    const notices: string[] = [];
    const legacyDouble = withDeprecationNotice(
      (n: number) => n * 2,
      'Usar multiply(n, 2)',
      (msg) => notices.push(msg),
    );
    assert.equal(legacyDouble(5), 10);
    assert.equal(notices.length, 1);
  });

  it('gestiona CRUD, validación y seed en CarDealershipService', () => {
    let seq = 0;
    const service = new CarDealershipService(() => `id-${++seq}`);
    const seeded = service.seed();
    assert.deepEqual(seeded, { brands: 3, cars: 3 });

    const ford = service.createBrand({ name: 'Ford' });
    assert.throws(() => service.createBrand({ name: 'ford' }), ConflictError);
    assert.throws(() => service.createBrand({ name: 'A' }), ValidationError);

    const mustang = service.createCar({ brandId: ford.id, model: 'Mustang', year: 2025 });
    assert.equal(service.listCars({ brandId: ford.id }).length, 1);

    const updated = service.updateCar(mustang.id, { model: 'Mustang GT', year: 2026 });
    assert.equal(updated.model, 'Mustang GT');
    assert.equal(updated.year, 2026);

    service.deleteCar(mustang.id);
    assert.throws(() => service.getCarById(mustang.id), NotFoundError);
  });

  it('pagina, normaliza, busca y cachea en PokedexService', async () => {
    assert.equal(extractPokemonNumber('https://pokeapi.co/api/v2/pokemon/25/'), 25);

    const adapter = new MockPokedexAdapter();
    const service = new PokedexService(adapter);

    const p1 = await service.fetchPage({ limit: 3, offset: 0 });
    assert.equal(p1.total, 10);
    assert.equal(p1.items.length, 3);
    assert.equal(p1.items[0]?.name, 'bulbasaur');
    assert.equal(adapter.requestCount, 1);

    // Segunda llamada idéntica sale de caché
    const p1Cached = await service.fetchPage({ limit: 3, offset: 0 });
    assert.deepEqual(p1Cached, p1);
    assert.equal(adapter.requestCount, 1);

    assert.equal(service.findByTerm('IVYSAUR')?.no, 2);
    assert.equal(service.findByTerm(3)?.name, 'venusaur');

    await assert.rejects(() => service.fetchPage({ limit: 0 }), RangeError);
    await assert.rejects(() => service.fetchPage({ offset: -1 }), RangeError);
  });
});
