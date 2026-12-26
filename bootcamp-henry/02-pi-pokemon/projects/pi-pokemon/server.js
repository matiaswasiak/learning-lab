/**
 * PI-Pokemon — Servidor HTTP REST (`node:http`) fiel a los endpoints originales del PI.
 */

import { createServer } from 'node:http';

import { PokemonService, PokemonValidationError } from './service.js';

const SECURITY_HEADERS = Object.freeze({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Content-Type': 'application/json; charset=utf-8',
});

async function readJson(req, maxBytes = 32 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) {
      const err = new Error('Payload demasiado grande.');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(chunk);
  }
  if (size === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf-8'));
  } catch {
    const err = new Error('JSON inválido.');
    err.statusCode = 400;
    throw err;
  }
}

export function createPokemonServer(service = new PokemonService()) {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const method = req.method ?? 'GET';

      if (method === 'GET' && url.pathname === '/types') {
        res.writeHead(200, SECURITY_HEADERS);
        return res.end(JSON.stringify({ types: service.listTypes() }));
      }

      if (method === 'GET' && url.pathname === '/pokemons') {
        const result = service.query({
          name: url.searchParams.get('name') ?? undefined,
          type: url.searchParams.get('type') ?? undefined,
          origin: url.searchParams.get('origin') ?? undefined,
          sort: url.searchParams.get('sort') ?? 'name',
          order: url.searchParams.get('order') ?? 'asc',
          page: url.searchParams.get('page') ?? 1,
          limit: url.searchParams.get('limit') ?? 12,
        });
        res.writeHead(200, SECURITY_HEADERS);
        return res.end(JSON.stringify(result));
      }

      if (method === 'POST' && url.pathname === '/pokemons') {
        const body = await readJson(req);
        const created = service.create(body);
        res.writeHead(201, SECURITY_HEADERS);
        return res.end(JSON.stringify(created));
      }

      const idMatch = /^\/pokemons\/([^/]+)$/.exec(url.pathname);
      if (method === 'GET' && idMatch) {
        const pokemon = service.findById(idMatch[1]);
        if (!pokemon) {
          res.writeHead(404, SECURITY_HEADERS);
          return res.end(JSON.stringify({ error: 'Pokémon no encontrado.' }));
        }
        res.writeHead(200, SECURITY_HEADERS);
        return res.end(JSON.stringify(pokemon));
      }

      res.writeHead(404, SECURITY_HEADERS);
      return res.end(JSON.stringify({ error: 'Ruta no encontrada.' }));
    } catch (err) {
      const status =
        err instanceof PokemonValidationError ? 400 : err.statusCode ?? 500;
      res.writeHead(status, SECURITY_HEADERS);
      return res.end(JSON.stringify({ error: err.message }));
    }
  });

  server.headersTimeout = 15_000;
  server.requestTimeout = 30_000;
  return server;
}
