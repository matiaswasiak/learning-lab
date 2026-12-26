/**
 * Lección 01 — Resolvers GraphQL y Patrón DataLoader (solución al problema N+1).
 *
 * Documentación oficial:
 * - GraphQL Execution: https://graphql.org/learn/execution/
 * - Batching & Caching (DataLoader): https://github.com/graphql/dataloader
 *
 * Problema N+1:
 * Si 1 query trae 20 pedidos y cada pedido llama `findClienteById(pedido.clienteId)`,
 * se ejecutan 1 + 20 = 21 consultas a la base de datos.
 * DataLoader acumula las claves pedidas en el mismo tick (`queueMicrotask`) y ejecuta
 * 1 sola consulta batch (`SELECT ... WHERE id IN (...)`).
 */

export class MiniDataLoader {
  #batchLoadFn;
  #cache = new Map();
  #queue = [];
  #scheduled = false;

  constructor(batchLoadFn) {
    if (typeof batchLoadFn !== 'function') {
      throw new TypeError('batchLoadFn debe ser una función.');
    }
    this.#batchLoadFn = batchLoadFn;
  }

  load(key) {
    if (this.#cache.has(key)) {
      return this.#cache.get(key);
    }

    const { promise, resolve, reject } = Promise.withResolvers();
    this.#cache.set(key, promise);
    this.#queue.push({ key, resolve, reject });

    if (!this.#scheduled) {
      this.#scheduled = true;
      queueMicrotask(() => this.#dispatch());
    }

    return promise;
  }

  async #dispatch() {
    const batch = this.#queue;
    this.#queue = [];
    this.#scheduled = false;

    const keys = batch.map((item) => item.key);
    try {
      const results = await this.#batchLoadFn(keys);
      if (!Array.isArray(results) || results.length !== keys.length) {
        throw new Error('batchLoadFn debe devolver un array con la misma longitud que keys.');
      }
      batch.forEach((item, idx) => item.resolve(results[idx]));
    } catch (err) {
      batch.forEach((item) => item.reject(err));
    }
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  let dbCalls = 0;
  const fakeDb = new Map([
    ['c1', { id: 'c1', nombre: 'Acme Corp' }],
    ['c2', { id: 'c2', nombre: 'Globex' }],
    ['c3', { id: 'c3', nombre: 'Initech' }],
  ]);

  const clienteLoader = new MiniDataLoader(async (ids) => {
    dbCalls += 1;
    return ids.map((id) => fakeDb.get(id) ?? null);
  });

  // 4 cargas concurrentes (incluyendo un duplicado 'c1') -> 1 sola llamada a DB
  const clientes = await Promise.all([
    clienteLoader.load('c1'),
    clienteLoader.load('c2'),
    clienteLoader.load('c1'),
    clienteLoader.load('c3'),
  ]);
  console.log('Clientes resueltos:', clientes);
  console.log('Total de llamadas reales a DB:', dbCalls);
}
