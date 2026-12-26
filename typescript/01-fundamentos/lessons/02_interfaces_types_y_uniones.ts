/**
 * Lección 02 — `interface` vs `type`, Uniones Discriminadas y Type Guards.
 *
 * Documentación oficial:
 * - Object Types: https://www.typescriptlang.org/docs/handbook/2/objects.html
 * - Discriminated Unions: https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions
 */

import { assertNever } from './01_tipos_basicos_y_narrowing.ts';

// `interface` es ideal para contratos de objetos extensibles; `type` para uniones, tuplas y alias.
export interface Auditable {
  readonly id: string;
  readonly createdAt: string;
}

export interface UserProfile extends Auditable {
  readonly email: string;
  readonly name: string;
  readonly bio?: string;
}

// Unión discriminada: patrón `Result<T, E>` para modelar errores explícitos sin lanzar excepciones
export type Ok<T> = { readonly ok: true; readonly value: T };
export type Err<E> = { readonly ok: false; readonly error: E };
export type Result<T, E = string> = Ok<T> | Err<E>;

export function ok<T>(value: T): Ok<T> {
  return { ok: true, value };
}

export function err<E>(error: E): Err<E> {
  return { ok: false, error };
}

// Unión discriminada de dominio: métodos de pago
export type PaymentMethod =
  | { readonly kind: 'card'; readonly last4: string; readonly brand: 'visa' | 'mastercard' }
  | { readonly kind: 'transfer'; readonly cbu: string }
  | { readonly kind: 'wallet'; readonly provider: string; readonly accountEmail: string };

export function describePayment(method: PaymentMethod): string {
  switch (method.kind) {
    case 'card':
      return `Tarjeta ${method.brand.toUpperCase()} terminada en ${method.last4}`;
    case 'transfer':
      return `Transferencia bancaria (CBU ***${method.cbu.slice(-4)})`;
    case 'wallet':
      return `Billetera ${method.provider} (${method.accountEmail})`;
    default:
      return assertNever(method);
  }
}

// Type predicate (`value is UserProfile`) para validar payloads externos (`unknown`)
export function isUserProfile(value: unknown): value is UserProfile {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  const hasValidBio = record['bio'] === undefined || typeof record['bio'] === 'string';
  return (
    typeof record['id'] === 'string' &&
    typeof record['createdAt'] === 'string' &&
    typeof record['email'] === 'string' &&
    typeof record['name'] === 'string' &&
    hasValidBio
  );
}

export function parseUserProfile(raw: unknown): Result<UserProfile, string> {
  if (!isUserProfile(raw)) {
    return err('El payload no cumple el contrato de UserProfile.');
  }
  if (!raw.email.includes('@')) {
    return err(`Email inválido: ${raw.email}`);
  }
  return ok(raw);
}

const argv1 = (globalThis as { process?: { argv?: string[] } }).process?.argv?.[1];
if (argv1 && import.meta.url.endsWith(argv1)) {
  const sample: unknown = {
    id: 'usr_1',
    createdAt: '2026-01-15T10:00:00Z',
    email: 'ada@example.dev',
    name: 'Ada Lovelace',
  };
  const parsed = parseUserProfile(sample);
  console.log('Resultado parseo:', parsed);
  console.log(
    'Pago:',
    describePayment({ kind: 'card', last4: '4242', brand: 'visa' }),
  );
}
