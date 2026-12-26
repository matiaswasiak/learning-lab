# 03 — Autenticación, Criptografía (`node:crypto`), JWT y RBAC

Consolida y moderniza `platzi-autenticacion` aplicando estándares actuales de seguridad en **Node.js 24** (`node:crypto` `scrypt`, `timingSafeEqual`, JWT HS256 conforme a RFC 7519, rotación de refresh tokens, RBAC y rate limiting).

> **Seguridad:** nunca commitear archivos `.env`. Usar [`.env.example`](./.env.example) como plantilla de configuración.

## Contenido

* [`lessons/01_hashing_scrypt_y_timing_safe.js`](./lessons/01_hashing_scrypt_y_timing_safe.js) — Derivación de contraseñas con `scrypt` (salt aleatorio de 16 bytes + formato autodescriptivo `scrypt$N$r$p$salt$key`) y comparación en tiempo constante con `timingSafeEqual`.
* [`lessons/02_jwt_hs256_y_rbac.js`](./lessons/02_jwt_hs256_y_rbac.js) — Firma y verificación de JWT HS256 (rechazando explícitamente `alg: none` y confusión de algoritmos, validando `exp`, `nbf`, `iss` y firma con `timingSafeEqual`) + control de acceso basado en roles (RBAC).
* [`projects/auth-service/server.js`](./projects/auth-service/server.js) — Servicio HTTP completo con:
  * `POST /auth/register` (hash `scrypt`)
  * `POST /auth/login` (Access Token corto + Refresh Token opaco rotatorio)
  * `POST /auth/refresh` (rotación 1-solo-uso con detección de reuso)
  * `GET /me` (ruta protegida por Bearer JWT)
  * `GET /admin/audit` (protegida por RBAC `role === 'admin'`)
  * Rate limiting en memoria (`429 Too Many Requests`)

## Ejecución

```bash
node lessons/01_hashing_scrypt_y_timing_safe.js
node lessons/02_jwt_hs256_y_rbac.js
node --test tests/03-auth.test.js
```

## Referencias oficiales

* [Node.js Crypto (`scrypt`, `timingSafeEqual`, `createHmac`)](https://nodejs.org/api/crypto.html)
* [RFC 7519 — JSON Web Token (JWT)](https://datatracker.ietf.org/doc/html/rfc7519)
* [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
