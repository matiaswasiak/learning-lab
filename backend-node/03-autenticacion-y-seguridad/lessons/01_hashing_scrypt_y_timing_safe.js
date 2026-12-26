/**
 * Lección 01 — Hashing seguro de contraseñas con `scrypt` y `timingSafeEqual`.
 *
 * Documentación oficial:
 * - `crypto.scrypt`: https://nodejs.org/api/crypto.html#cryptoscryptpassword-salt-keylen-options-callback
 * - `crypto.timingSafeEqual`: https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b
 * - OWASP Password Storage: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
 */

import { randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCb);

// Parámetros equilibrados para entorno educativo y producción estándar (N=16384 usa ~16MB por hash)
const DEFAULT_PARAMS = Object.freeze({
  N: 16_384,
  r: 8,
  p: 1,
  keylen: 64,
});

export async function hashPassword(password, params = DEFAULT_PARAMS) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new RangeError('La contraseña debe tener al menos 8 caracteres.');
  }

  const salt = randomBytes(16);
  const maxmem = 128 * params.N * params.r * 2;
  const derivedKey = await scrypt(password, salt, params.keylen, {
    N: params.N,
    r: params.r,
    p: params.p,
    maxmem,
  });

  return [
    'scrypt',
    params.N,
    params.r,
    params.p,
    salt.toString('base64url'),
    derivedKey.toString('base64url'),
  ].join('$');
}

export async function verifyPassword(password, storedHash) {
  if (typeof password !== 'string' || typeof storedHash !== 'string') {
    return false;
  }

  const parts = storedHash.split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') {
    return false;
  }

  const [, nRaw, rRaw, pRaw, saltB64, keyB64] = parts;
  const N = Number(nRaw);
  const r = Number(rRaw);
  const p = Number(pRaw);
  if (!Number.isInteger(N) || !Number.isInteger(r) || !Number.isInteger(p)) {
    return false;
  }

  try {
    const salt = Buffer.from(saltB64, 'base64url');
    const storedKey = Buffer.from(keyB64, 'base64url');
    const maxmem = 128 * N * r * 2;
    const derivedKey = await scrypt(password, salt, storedKey.length, { N, r, p, maxmem });

    if (derivedKey.length !== storedKey.length) {
      return false;
    }
    return timingSafeEqual(derivedKey, storedKey);
  } catch {
    return false;
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  const hash = await hashPassword('MiClaveSegura2026!');
  console.log('Hash generado:', hash.slice(0, 40) + '...');
  console.log('Verificación correcta:', await verifyPassword('MiClaveSegura2026!', hash));
  console.log('Verificación incorrecta:', await verifyPassword('otra-clave', hash));
}
