/**
 * Capa Network — Respuestas JSON consistentes con cabeceras de seguridad.
 */

import { SECURITY_HEADERS } from '../../../lessons/01_http_server_y_limites.js';

export function sendSuccess(res, statusCode, data) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify({ error: null, data }));
}

export function sendError(res, statusCode, message) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify({ error: message, data: null }));
}
