/**
 * Lección 01 — Servidor HTTP seguro en Node.js 24 (`node:http`).
 *
 * Documentación oficial:
 * - HTTP Server & Timeouts: https://nodejs.org/api/http.html#class-httpserver
 * - HTTP Request Streaming: https://nodejs.org/api/http.html#class-httpincomingmessage
 */

export class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
  }
}

export const SECURITY_HEADERS = Object.freeze({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
});

// Consume el stream `req` con límite estricto de bytes para prevenir DoS por agotamiento de RAM
export async function readJsonBody(req, maxBytes = 64 * 1024) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > maxBytes) {
      throw new HttpError(413, `El payload excede el límite de ${maxBytes} bytes.`);
    }
    chunks.push(chunk);
  }

  if (totalBytes === 0) {
    return {};
  }

  const raw = Buffer.concat(chunks).toString('utf-8');
  try {
    return JSON.parse(raw);
  } catch {
    throw new HttpError(400, 'El cuerpo de la petición no es un JSON válido.');
  }
}

export function hardenHttpServer(server) {
  server.headersTimeout = 15_000;
  server.requestTimeout = 30_000;
  server.keepAliveTimeout = 5_000;

  server.on('clientError', (_err, socket) => {
    if (socket.writable) {
      socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
    }
  });

  return server;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  console.log('Cabeceras de seguridad configuradas:', SECURITY_HEADERS);
}
