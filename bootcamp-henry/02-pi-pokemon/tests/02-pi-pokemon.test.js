import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { createPokemonServer } from '../projects/pi-pokemon/server.js';

describe('02-pi-pokemon (Proyecto Final SoyHenry)', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createPokemonServer();
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('lista tipos, unifica API + DB, filtra, ordena por ataque y valida creación', async () => {
    const typesRes = await fetch(`${baseUrl}/types`);
    assert.equal(typesRes.status, 200);
    const { types } = await typesRes.json();
    assert.ok(types.includes('electric') && types.includes('fire'));

    // Crear un Pokémon custom en DB
    const createRes = await fetch(`${baseUrl}/pokemons`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Henrymon',
        hp: 80,
        attack: 95,
        defense: 70,
        speed: 85,
        height: 12,
        weight: 120,
        types: ['electric', 'dragon'],
      }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.source, 'db');

    // Buscar por ID UUID creado en DB
    const detailRes = await fetch(`${baseUrl}/pokemons/${created.id}`);
    assert.equal(detailRes.status, 200);
    assert.equal((await detailRes.json()).name, 'henrymon');

    // Ordenar por ataque descendente -> Henrymon (95) debe salir primero
    const sortedRes = await fetch(`${baseUrl}/pokemons?sort=attack&order=desc`);
    const sorted = await sortedRes.json();
    assert.equal(sorted.total, 5);
    assert.equal(sorted.results[0].name, 'henrymon');

    // Filtrar por origen 'db' y tipo 'dragon'
    const filteredRes = await fetch(`${baseUrl}/pokemons?origin=db&type=dragon`);
    const filtered = await filteredRes.json();
    assert.equal(filtered.total, 1);

    // Rechazar tipo inexistente con 400
    const badRes = await fetch(`${baseUrl}/pokemons`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Fakemon',
        hp: 50,
        attack: 50,
        defense: 50,
        speed: 50,
        height: 10,
        weight: 10,
        types: ['tipo-inexistente'],
      }),
    });
    assert.equal(badRes.status, 400);

    // ID inexistente -> 404
    const notFound = await fetch(`${baseUrl}/pokemons/999999`);
    assert.equal(notFound.status, 404);
  });
});
