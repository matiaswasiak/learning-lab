/**
 * Servidor HTTP `POST /graphql` para el CRM GraphQL.
 */

import { createServer } from 'node:http';

import {
  HttpError,
  SECURITY_HEADERS,
  hardenHttpServer,
  readJsonBody,
} from '../../../02-http-y-arquitectura-rest/lessons/01_http_server_y_limites.js';
import { executeGraphQL } from './engine.js';
import { createCrmResolvers, createCrmState } from './resolvers.js';

export function createCrmGraphQLServer({ state = createCrmState() } = {}) {
  const resolvers = createCrmResolvers(state);

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      if (req.method !== 'POST' || url.pathname !== '/graphql') {
        res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ errors: [{ message: 'Usar POST /graphql' }] }));
      }

      const body = await readJsonBody(req, 64 * 1024);
      const sellerHeader = req.headers['x-seller-id'];
      const context = sellerHeader ? { user: { id: String(sellerHeader) } } : {};

      const response = await executeGraphQL({
        query: body.query ?? '',
        variables: body.variables ?? {},
        resolvers,
        context,
      });

      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
      });
      return res.end(JSON.stringify(response));
    } catch (err) {
      const status = err instanceof HttpError ? err.statusCode : 500;
      res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ data: null, errors: [{ message: err.message }] }));
    }
  });

  return hardenHttpServer(server);
}
