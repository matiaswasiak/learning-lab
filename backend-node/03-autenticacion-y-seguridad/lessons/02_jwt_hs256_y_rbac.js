/**
 * Lección 02 — JWT HS256 (RFC 7519) con `node:crypto` y Autorización RBAC.
 *
 * Documentación oficial:
 * - `crypto.createHmac`: https://nodejs.org/api/crypto.html#cryptocreatehmacalgorithm-key-options
 * - RFC 7519 (JWT): https://datatracker.ietf.org/doc/html/rfc7519
 * - RFC 8725 (JWT Best Current Practices): https://datatracker.ietf.org/doc/html/rfc8725
 */

import { createHmac, timingSafeEqual } from 'node:crypto';

export class AuthError extends Error {
  constructor(message, statusCode = 401) {
    super(message);
    this.name = 'AuthError';
    this.statusCode = statusCode;
  }
}

function encodeJson(obj) {
  return Buffer.from(JSON.stringify(obj), 'utf-8').toString('base64url');
}

function decodeJson(segment) {
  const raw = Buffer.from(segment, 'base64url').toString('utf-8');
  return JSON.parse(raw);
}

function computeSignature(signingInput, secret) {
  return createHmac('sha256', secret).update(signingInput).digest();
}

export function signJwt(
  payload,
  secret,
  { expiresInSeconds = 900, issuer = 'learning-lab-auth', nowSeconds = Math.floor(Date.now() / 1000) } = {},
) {
  if (!secret || secret.length < 16) {
    throw new RangeError('El secreto JWT debe tener al menos 16 caracteres.');
  }

  const header = { alg: 'HS256', typ: 'JWT' };
  const claims = {
    ...payload,
    iss: issuer,
    iat: nowSeconds,
    exp: nowSeconds + expiresInSeconds,
  };

  const signingInput = `${encodeJson(header)}.${encodeJson(claims)}`;
  const signature = computeSignature(signingInput, secret).toString('base64url');
  return `${signingInput}.${signature}`;
}

export function verifyJwt(
  token,
  secret,
  { expectedIssuer = 'learning-lab-auth', nowSeconds = Math.floor(Date.now() / 1000) } = {},
) {
  if (typeof token !== 'string') {
    throw new AuthError('Token ausente o inválido.');
  }

  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new AuthError('Formato de JWT inválido.');
  }

  const [headerSeg, payloadSeg, sigSeg] = parts;
  let header;
  let claims;
  try {
    header = decodeJson(headerSeg);
    claims = decodeJson(payloadSeg);
  } catch {
    throw new AuthError('No se pudo decodificar el JWT.');
  }

  // Defensa explícita contra Algorithm Confusion y `alg: "none"` (RFC 8725)
  if (header.alg !== 'HS256' || header.typ !== 'JWT') {
    throw new AuthError('Algoritmo JWT no permitido.');
  }

  const expectedSig = computeSignature(`${headerSeg}.${payloadSeg}`, secret);
  const providedSig = Buffer.from(sigSeg, 'base64url');

  if (expectedSig.length !== providedSig.length || !timingSafeEqual(expectedSig, providedSig)) {
    throw new AuthError('Firma JWT inválida.');
  }

  if (typeof claims.exp !== 'number' || nowSeconds >= claims.exp) {
    throw new AuthError('Token expirado.');
  }

  if (claims.nbf !== undefined && nowSeconds < claims.nbf) {
    throw new AuthError('Token aún no válido (nbf).');
  }

  if (expectedIssuer && claims.iss !== expectedIssuer) {
    throw new AuthError('Issuer (iss) inválido.');
  }

  return claims;
}

export function assertHasRole(claims, allowedRoles) {
  if (!claims || !allowedRoles.includes(claims.role)) {
    throw new AuthError('No tienes permisos suficientes para este recurso.', 403);
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  const demoSecret = 'demo-local-secret-do-not-use-in-prod';
  const token = signJwt({ sub: 'usr_1', role: 'admin' }, demoSecret, { expiresInSeconds: 60 });
  const verified = verifyJwt(token, demoSecret);
  assertHasRole(verified, ['admin']);
  console.log('JWT verificado OK:', { sub: verified.sub, role: verified.role, exp: verified.exp });
}
