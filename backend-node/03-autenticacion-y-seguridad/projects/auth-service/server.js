/**
 * Proyecto Auth Service — Register, Login, Refresh Rotation, RBAC y Rate Limiting.
 */

import { randomBytes, randomUUID } from 'node:crypto';
import { createServer } from 'node:http';

import {
  HttpError,
  SECURITY_HEADERS,
  hardenHttpServer,
  readJsonBody,
} from '../../../02-http-y-arquitectura-rest/lessons/01_http_server_y_limites.js';
import { hashPassword, verifyPassword } from '../../lessons/01_hashing_scrypt_y_timing_safe.js';
import { AuthError, assertHasRole, signJwt, verifyJwt } from '../../lessons/02_jwt_hs256_y_rbac.js';

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(body));
}

export function createAuthServer({
  jwtSecret = randomBytes(32).toString('hex'),
  accessTtlSeconds = 900,
  rateLimitMax = 20,
  rateLimitWindowMs = 60_000,
} = {}) {
  const usersByEmail = new Map();
  const refreshTokens = new Map(); // token -> { userId, email, role, used: boolean }
  const rateBuckets = new Map(); // key -> { count, resetAt }

  function checkRateLimit(clientKey) {
    const now = Date.now();
    const bucket = rateBuckets.get(clientKey);
    if (!bucket || now >= bucket.resetAt) {
      rateBuckets.set(clientKey, { count: 1, resetAt: now + rateLimitWindowMs });
      return;
    }
    bucket.count += 1;
    if (bucket.count > rateLimitMax) {
      throw new HttpError(429, 'Demasiadas peticiones. Intenta más tarde.');
    }
  }

  function issueTokenPair(user) {
    const accessToken = signJwt(
      { sub: user.id, email: user.email, role: user.role },
      jwtSecret,
      { expiresInSeconds: accessTtlSeconds },
    );
    const refreshToken = randomBytes(32).toString('base64url');
    refreshTokens.set(refreshToken, {
      userId: user.id,
      email: user.email,
      role: user.role,
      used: false,
    });
    return { accessToken, refreshToken };
  }

  function extractBearer(req) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw new AuthError('Cabecera Authorization Bearer requerida.');
    }
    return header.slice('Bearer '.length).trim();
  }

  const server = createServer(async (req, res) => {
    try {
      const clientKey = req.socket.remoteAddress ?? 'local';
      checkRateLimit(clientKey);

      const url = new URL(req.url ?? '/', 'http://localhost');
      const method = req.method ?? 'GET';

      if (method === 'POST' && url.pathname === '/auth/register') {
        const body = await readJsonBody(req, 16 * 1024);
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const role = body.role === 'admin' ? 'admin' : 'user';
        if (!email.includes('@')) {
          throw new HttpError(400, 'Email inválido.');
        }
        if (usersByEmail.has(email)) {
          throw new HttpError(409, 'El email ya está registrado.');
        }

        let passwordHash;
        try {
          passwordHash = await hashPassword(body.password);
        } catch (err) {
          throw new HttpError(400, err.message);
        }

        const user = { id: randomUUID(), email, role, passwordHash };
        usersByEmail.set(email, user);
        return sendJson(res, 201, { id: user.id, email: user.email, role: user.role });
      }

      if (method === 'POST' && url.pathname === '/auth/login') {
        const body = await readJsonBody(req, 16 * 1024);
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const user = usersByEmail.get(email);
        const valid = user ? await verifyPassword(body.password, user.passwordHash) : false;
        if (!user || !valid) {
          throw new AuthError('Credenciales inválidas.', 401);
        }
        return sendJson(res, 200, issueTokenPair(user));
      }

      if (method === 'POST' && url.pathname === '/auth/refresh') {
        const body = await readJsonBody(req, 16 * 1024);
        const record = refreshTokens.get(body.refreshToken);
        if (!record) {
          throw new AuthError('Refresh token inválido.', 401);
        }
        // Rotación estricta: si un token ya usado vuelve a enviarse, revocar todas las sesiones del usuario
        if (record.used) {
          for (const [tok, entry] of refreshTokens.entries()) {
            if (entry.userId === record.userId) {
              refreshTokens.delete(tok);
            }
          }
          throw new AuthError('Reuso de refresh token detectado. Sesiones revocadas.', 401);
        }
        record.used = true;
        return sendJson(
          res,
          200,
          issueTokenPair({ id: record.userId, email: record.email, role: record.role }),
        );
      }

      if (method === 'GET' && url.pathname === '/me') {
        const claims = verifyJwt(extractBearer(req), jwtSecret);
        return sendJson(res, 200, { id: claims.sub, email: claims.email, role: claims.role });
      }

      if (method === 'GET' && url.pathname === '/admin/audit') {
        const claims = verifyJwt(extractBearer(req), jwtSecret);
        assertHasRole(claims, ['admin']);
        return sendJson(res, 200, { totalUsers: usersByEmail.size });
      }

      return sendJson(res, 404, { error: 'Ruta no encontrada.' });
    } catch (err) {
      if (err instanceof HttpError || err instanceof AuthError) {
        return sendJson(res, err.statusCode, { error: err.message });
      }
      return sendJson(res, 500, { error: 'Error interno del servidor.' });
    }
  });

  return hardenHttpServer(server);
}
