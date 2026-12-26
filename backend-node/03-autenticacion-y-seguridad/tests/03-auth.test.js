import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { hashPassword, verifyPassword } from '../lessons/01_hashing_scrypt_y_timing_safe.js';
import { AuthError, signJwt, verifyJwt } from '../lessons/02_jwt_hs256_y_rbac.js';
import { createAuthServer } from '../projects/auth-service/server.js';

describe('03-autenticacion-y-seguridad', () => {
  it('hashea con scrypt usando salts únicos y verifica en tiempo constante', async () => {
    const h1 = await hashPassword('ClaveMuyFuerte2026!');
    const h2 = await hashPassword('ClaveMuyFuerte2026!');
    assert.notEqual(h1, h2);
    assert.equal(await verifyPassword('ClaveMuyFuerte2026!', h1), true);
    assert.equal(await verifyPassword('otra-clave-erronea', h1), false);
    assert.equal(await verifyPassword('x', 'formato-corrupto'), false);
  });

  it('rechaza JWT manipulados, expirados o con alg: none', () => {
    const secret = 'test-only-secret-key-at-least-32-chars';
    const token = signJwt({ sub: 'u1', role: 'user' }, secret, {
      expiresInSeconds: 60,
      nowSeconds: 1_000,
    });

    const claims = verifyJwt(token, secret, { nowSeconds: 1_030 });
    assert.equal(claims.sub, 'u1');

    // Expirado
    assert.throws(() => verifyJwt(token, secret, { nowSeconds: 1_061 }), AuthError);

    // Payload manipulado
    const [h, , s] = token.split('.');
    const forgedPayload = Buffer.from(
      JSON.stringify({ sub: 'u1', role: 'admin', iss: 'learning-lab-auth', exp: 2_000 }),
    ).toString('base64url');
    assert.throws(() => verifyJwt(`${h}.${forgedPayload}.${s}`, secret, { nowSeconds: 1_030 }), AuthError);

    // Ataque alg: none
    const noneHeader = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url');
    assert.throws(() => verifyJwt(`${noneHeader}.${forgedPayload}.`, secret, { nowSeconds: 1_030 }), AuthError);
  });

  describe('Auth Service HTTP (register, login, RBAC, refresh rotation y rate limit)', () => {
    let server;
    let baseUrl;

    before(async () => {
      server = createAuthServer({
        jwtSecret: 'integration-test-secret-key-32-bytes',
        rateLimitMax: 15,
      });
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      baseUrl = `http://127.0.0.1:${server.address().port}`;
    });

    after(async () => {
      await new Promise((resolve) => server.close(resolve));
    });

    it('completa el ciclo register -> login -> /me -> RBAC 403 -> refresh rotation', async () => {
      const reg = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'user@example.com', password: 'Password2026!' }),
      });
      assert.equal(reg.status, 201);

      const login = await fetch(`${baseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'user@example.com', password: 'Password2026!' }),
      });
      assert.equal(login.status, 200);
      const { accessToken, refreshToken } = await login.json();

      const me = await fetch(`${baseUrl}/me`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      assert.equal(me.status, 200);
      assert.equal((await me.json()).email, 'user@example.com');

      // Usuario estándar no puede acceder a /admin/audit
      const forbidden = await fetch(`${baseUrl}/admin/audit`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      assert.equal(forbidden.status, 403);

      // Rotación de refresh token
      const rotated = await fetch(`${baseUrl}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      assert.equal(rotated.status, 200);

      // Reuso del refresh token viejo -> revocado (401)
      const reused = await fetch(`${baseUrl}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      assert.equal(reused.status, 401);
    });

    it('permite acceso admin a /admin/audit y aplica rate limiting 429', async () => {
      const regAdmin = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@example.com',
          password: 'AdminPassword2026!',
          role: 'admin',
        }),
      });
      assert.equal(regAdmin.status, 201);

      const loginAdmin = await fetch(`${baseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@example.com', password: 'AdminPassword2026!' }),
      });
      const { accessToken } = await loginAdmin.json();

      const audit = await fetch(`${baseUrl}/admin/audit`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      assert.equal(audit.status, 200);
      assert.ok((await audit.json()).totalUsers >= 2);

      // Superar rateLimitMax dispara 429
      let hit429 = false;
      for (let i = 0; i < 15; i += 1) {
        const res = await fetch(`${baseUrl}/me`);
        if (res.status === 429) {
          hit429 = true;
          break;
        }
      }
      assert.equal(hit429, true);
    });
  });
});
