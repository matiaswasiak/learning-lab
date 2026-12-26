/**
 * Lección 01 — Clases ES/TS modernas, Inyección de Dependencias y Patrón Adapter.
 *
 * Documentación oficial:
 * - Classes: https://www.typescriptlang.org/docs/handbook/2/classes.html
 * - `erasableSyntaxOnly`: https://www.typescriptlang.org/tsconfig/#erasableSyntaxOnly
 *
 * Nota sobre `erasableSyntaxOnly` y Decorators:
 * - No usamos parameter properties (`constructor(private readonly http: HttpClient)`)
 *   porque generan asignación implícita en runtime. En su lugar declaramos campos
 *   reales (`readonly #http: HttpClient;`) compatibles con Node.js 24 nativo.
 * - Los decoradores experimentales (`experimentalDecorators` de NestJS/Angular legacy)
 *   requieren compilación previa; para runtime nativo preferimos composición funcional
 *   y wrappers explícitos.
 */

// Puerto (interfaz) que desacopla el dominio del cliente HTTP concreto (fetch, axios, mock)
export interface HttpClient {
  get<T>(url: string): Promise<T>;
}

// Implementación nativa con Web Fetch API (cero dependencias)
export class FetchHttpClient implements HttpClient {
  async get<T>(url: string): Promise<T> {
    const response = await fetch(url, { signal: AbortSignal.timeout(5_000) });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} al consultar ${url}`);
    }
    return (await response.json()) as T;
  }
}

// Implementación determinista para tests unitarios y demos offline
export class StubHttpClient implements HttpClient {
  readonly #fixtures: ReadonlyMap<string, unknown>;

  constructor(fixtures: Record<string, unknown>) {
    this.#fixtures = new Map(Object.entries(fixtures));
  }

  async get<T>(url: string): Promise<T> {
    if (!this.#fixtures.has(url)) {
      throw new Error(`Fixture no encontrada para ${url}`);
    }
    return structuredClone(this.#fixtures.get(url)) as T;
  }
}

export interface PokemonMovesPayload {
  readonly id: number;
  readonly name: string;
  readonly moves: readonly { readonly move: { readonly name: string } }[];
}

// Entidad de dominio con Inyección de Dependencias por constructor
export class PokemonInspector {
  readonly #id: number;
  readonly #name: string;
  readonly #http: HttpClient;

  constructor(id: number, name: string, http: HttpClient) {
    this.#id = id;
    this.#name = name;
    this.#http = http;
  }

  get id(): number {
    return this.#id;
  }

  get name(): string {
    return this.#name;
  }

  async fetchMoveNames(): Promise<readonly string[]> {
    const data = await this.#http.get<PokemonMovesPayload>(
      `https://pokeapi.co/api/v2/pokemon/${this.#id}`,
    );
    return data.moves.map((entry) => entry.move.name);
  }
}

// Reemplazo componible y erasable de un `@Deprecated()` decorator de clase/método
export function withDeprecationNotice<Args extends unknown[], R>(
  fn: (...args: Args) => R,
  reason: string,
  warn: (message: string) => void = console.warn,
): (...args: Args) => R {
  return (...args: Args): R => {
    warn(`[DEPRECATED] ${reason}`);
    return fn(...args);
  };
}

const argv1 = (globalThis as { process?: { argv?: string[] } }).process?.argv?.[1];
if (argv1 && import.meta.url.endsWith(argv1)) {
  const stub = new StubHttpClient({
    'https://pokeapi.co/api/v2/pokemon/25': {
      id: 25,
      name: 'pikachu',
      moves: [{ move: { name: 'thunderbolt' } }, { move: { name: 'quick-attack' } }],
    },
  });
  const pikachu = new PokemonInspector(25, 'Pikachu', stub);
  console.log('Movimientos de Pikachu:', await pikachu.fetchMoveNames());
}
