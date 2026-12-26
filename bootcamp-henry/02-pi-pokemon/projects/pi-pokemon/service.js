/**
 * PI-Pokemon — Servicio de dominio (unificación API + DB, filtros, orden y creación N:M).
 */

import { randomUUID } from 'node:crypto';

export const DEFAULT_TYPES = Object.freeze([
  'normal',
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
]);

export const DEFAULT_API_FIXTURES = Object.freeze([
  { id: '1', name: 'bulbasaur', hp: 45, attack: 49, defense: 49, speed: 45, height: 7, weight: 69, types: ['grass', 'poison'], source: 'api' },
  { id: '4', name: 'charmander', hp: 39, attack: 52, defense: 43, speed: 65, height: 6, weight: 85, types: ['fire'], source: 'api' },
  { id: '7', name: 'squirtle', hp: 44, attack: 48, defense: 65, speed: 43, height: 5, weight: 90, types: ['water'], source: 'api' },
  { id: '25', name: 'pikachu', hp: 35, attack: 55, defense: 40, speed: 90, height: 4, weight: 60, types: ['electric'], source: 'api' },
]);

export class PokemonValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PokemonValidationError';
  }
}

export class PokemonService {
  #apiPokemons;
  #dbPokemons = new Map();
  #types;

  constructor({ apiFixtures = DEFAULT_API_FIXTURES, types = DEFAULT_TYPES } = {}) {
    this.#apiPokemons = apiFixtures.map((p) => structuredClone(p));
    this.#types = new Set(types);
  }

  listTypes() {
    return Array.from(this.#types);
  }

  #allPokemons() {
    return [...this.#apiPokemons, ...this.#dbPokemons.values()].map((p) => structuredClone(p));
  }

  findById(id) {
    const key = String(id);
    if (this.#dbPokemons.has(key)) {
      return structuredClone(this.#dbPokemons.get(key));
    }
    const found = this.#apiPokemons.find((p) => p.id === key);
    return found ? structuredClone(found) : null;
  }

  query({ name, type, origin, sort = 'name', order = 'asc', page = 1, limit = 12 } = {}) {
    let list = this.#allPokemons();

    if (name) {
      const normalized = name.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase() === normalized);
    }

    if (type) {
      const normalizedType = type.trim().toLowerCase();
      list = list.filter((p) => p.types.includes(normalizedType));
    }

    if (origin === 'api' || origin === 'db') {
      list = list.filter((p) => p.source === origin);
    }

    const direction = order === 'desc' ? -1 : 1;
    list = list.toSorted((a, b) => {
      if (sort === 'attack') {
        return (a.attack - b.attack) * direction;
      }
      return a.name.localeCompare(b.name) * direction;
    });

    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 12));
    const start = (safePage - 1) * safeLimit;

    return {
      total: list.length,
      page: safePage,
      limit: safeLimit,
      results: list.slice(start, start + safeLimit),
    };
  }

  create(input) {
    const name = typeof input?.name === 'string' ? input.name.trim().toLowerCase() : '';
    if (name.length < 2) {
      throw new PokemonValidationError('El nombre del Pokémon debe tener al menos 2 caracteres.');
    }

    const exists = this.#allPokemons().some((p) => p.name === name);
    if (exists) {
      throw new PokemonValidationError(`Ya existe un Pokémon llamado "${name}".`);
    }

    const numericFields = ['hp', 'attack', 'defense', 'speed', 'height', 'weight'];
    const stats = {};
    for (const field of numericFields) {
      const val = Number(input[field]);
      if (!Number.isFinite(val) || val < 1 || val > 999) {
        throw new PokemonValidationError(`El atributo "${field}" debe estar entre 1 y 999.`);
      }
      stats[field] = val;
    }

    if (!Array.isArray(input.types) || input.types.length === 0 || input.types.length > 2) {
      throw new PokemonValidationError('Debes asignar 1 o 2 tipos válidos.');
    }

    const normalizedTypes = [...new Set(input.types.map((t) => String(t).trim().toLowerCase()))];
    for (const t of normalizedTypes) {
      if (!this.#types.has(t)) {
        throw new PokemonValidationError(`Tipo de Pokémon desconocido: "${t}".`);
      }
    }

    const created = {
      id: randomUUID(),
      name,
      ...stats,
      types: normalizedTypes,
      source: 'db',
    };
    this.#dbPokemons.set(created.id, created);
    return structuredClone(created);
  }
}
