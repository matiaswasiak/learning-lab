/**
 * Lección 01 — Genéricos, Constraints (`extends`, `keyof`) y Repositorio Genérico.
 *
 * Documentación oficial:
 * - Generics: https://www.typescriptlang.org/docs/handbook/2/generics.html
 * - Keyof Type Operator: https://www.typescriptlang.org/docs/handbook/2/keyof-types.html
 */

export interface Entity {
  readonly id: string;
}

// Extrae una propiedad existente de cualquier colección manteniendo el tipo exacto del valor
export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

// Agrupa elementos por una clave cuyo valor sea string o number
export function groupByKey<
  T,
  K extends { [P in keyof T]: T[P] extends PropertyKey ? P : never }[keyof T],
>(items: readonly T[], key: K): Map<T[K], T[]> {
  const grouped = new Map<T[K], T[]>();
  for (const item of items) {
    const groupKey = item[key];
    const bucket = grouped.get(groupKey);
    if (bucket) {
      bucket.push(item);
    } else {
      grouped.set(groupKey, [item]);
    }
  }
  return grouped;
}

// Contrato genérico de repositorio (desacopla lógica de negocio de la persistencia)
export interface Repository<T extends Entity> {
  findAll(): readonly T[];
  findById(id: string): T | undefined;
  save(entity: T): T;
  delete(id: string): boolean;
}

export class InMemoryRepository<T extends Entity> implements Repository<T> {
  readonly #items = new Map<string, T>();

  constructor(initialItems: readonly T[] = []) {
    for (const item of initialItems) {
      this.#items.set(item.id, structuredClone(item));
    }
  }

  findAll(): readonly T[] {
    return Array.from(this.#items.values(), (item) => structuredClone(item));
  }

  findById(id: string): T | undefined {
    const found = this.#items.get(id);
    return found ? structuredClone(found) : undefined;
  }

  save(entity: T): T {
    const copy = structuredClone(entity);
    this.#items.set(copy.id, copy);
    return structuredClone(copy);
  }

  delete(id: string): boolean {
    return this.#items.delete(id);
  }
}

const argv1 = (globalThis as { process?: { argv?: string[] } }).process?.argv?.[1];
if (argv1 && import.meta.url.endsWith(argv1)) {
  interface Course extends Entity {
    title: string;
    track: 'python' | 'typescript' | 'node';
  }

  const repo = new InMemoryRepository<Course>([
    { id: 'c1', title: 'TypeScript 6.0', track: 'typescript' },
    { id: 'c2', title: 'Node.js 24 Core', track: 'node' },
  ]);

  console.log('Títulos:', pluck(repo.findAll(), 'title'));
  console.log('Agrupado por track:', groupByKey(repo.findAll(), 'track'));
}
