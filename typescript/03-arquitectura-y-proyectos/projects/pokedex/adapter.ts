/**
 * Proyecto Pokédex — Contrato `HttpAdapter` y adaptadores (Fetch + Mock offline).
 * Refactorización limpia en TypeScript 6 del proyecto `pokedex`.
 */

export interface HttpAdapter {
  get<T>(url: string): Promise<T>;
}

export class FetchHttpAdapter implements HttpAdapter {
  async get<T>(url: string): Promise<T> {
    const response = await fetch(url, { signal: AbortSignal.timeout(5_000) });
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status} en ${url}`);
    }
    return (await response.json()) as T;
  }
}

export interface PokeApiListResponse {
  readonly count: number;
  readonly results: readonly { readonly name: string; readonly url: string }[];
}

export class MockPokedexAdapter implements HttpAdapter {
  readonly #records: readonly { readonly name: string; readonly url: string }[];
  #requestCount = 0;

  constructor(
    names: readonly string[] = [
      'bulbasaur',
      'ivysaur',
      'venusaur',
      'charmander',
      'charmeleon',
      'charizard',
      'squirtle',
      'wartortle',
      'blastoise',
      'pikachu',
    ],
  ) {
    this.#records = names.map((name, index) => ({
      name,
      url: `https://pokeapi.co/api/v2/pokemon/${index + 1}/`,
    }));
  }

  get requestCount(): number {
    return this.#requestCount;
  }

  async get<T>(url: string): Promise<T> {
    this.#requestCount += 1;
    const parsed = new URL(url);
    const limit = Number(parsed.searchParams.get('limit') ?? '20');
    const offset = Number(parsed.searchParams.get('offset') ?? '0');

    const payload: PokeApiListResponse = {
      count: this.#records.length,
      results: this.#records.slice(offset, offset + limit),
    };
    return payload as T;
  }
}
