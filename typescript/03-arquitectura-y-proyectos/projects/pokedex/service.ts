/**
 * Proyecto Pokédex — Servicio con paginación validada, normalización y caché.
 */

import type { HttpAdapter, PokeApiListResponse } from './adapter.ts';

export interface PokemonEntry {
  readonly no: number;
  readonly name: string;
}

export interface PaginationDto {
  readonly limit?: number;
  readonly offset?: number;
}

export interface PaginatedResult<T> {
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
  readonly items: readonly T[];
}

export function extractPokemonNumber(url: string): number {
  const segments = url.split('/').filter((segment) => segment.length > 0);
  const raw = segments.at(-1);
  const no = Number(raw);
  if (!Number.isInteger(no) || no <= 0) {
    throw new Error(`No se pudo extraer el número de Pokémon desde "${url}".`);
  }
  return no;
}

export class PokedexService {
  readonly #http: HttpAdapter;
  readonly #baseUrl: string;
  readonly #catalog = new Map<number, PokemonEntry>();
  readonly #cache = new Map<string, PaginatedResult<PokemonEntry>>();

  constructor(http: HttpAdapter, baseUrl = 'https://pokeapi.co/api/v2/pokemon') {
    this.#http = http;
    this.#baseUrl = baseUrl;
  }

  async fetchPage(pagination: PaginationDto = {}): Promise<PaginatedResult<PokemonEntry>> {
    const limit = pagination.limit ?? 5;
    const offset = pagination.offset ?? 0;

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new RangeError('limit debe ser un entero entre 1 y 100.');
    }
    if (!Number.isInteger(offset) || offset < 0) {
      throw new RangeError('offset debe ser un entero >= 0.');
    }

    const cacheKey = `${limit}:${offset}`;
    const cached = this.#cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const data = await this.#http.get<PokeApiListResponse>(
      `${this.#baseUrl}?limit=${limit}&offset=${offset}`,
    );

    const items: PokemonEntry[] = data.results.map(({ name, url }) => {
      const entry: PokemonEntry = {
        no: extractPokemonNumber(url),
        name: name.trim().toLowerCase(),
      };
      this.#catalog.set(entry.no, entry);
      return entry;
    });

    const page: PaginatedResult<PokemonEntry> = {
      total: data.count,
      limit,
      offset,
      items,
    };
    this.#cache.set(cacheKey, page);
    return page;
  }

  findByTerm(term: string | number): PokemonEntry | undefined {
    const asNumber = typeof term === 'number' ? term : Number(term);
    if (Number.isInteger(asNumber) && asNumber > 0) {
      return this.#catalog.get(asNumber);
    }
    const normalized = String(term).trim().toLowerCase();
    for (const entry of this.#catalog.values()) {
      if (entry.name === normalized) {
        return entry;
      }
    }
    return undefined;
  }
}
