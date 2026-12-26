/**
 * Lección 01 — Tipos básicos, `unknown` vs `any`, `never`, `as const` y `satisfies`.
 *
 * Documentación oficial:
 * - Everyday Types: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
 * - Narrowing & `never`: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
 * - `erasableSyntaxOnly`: https://www.typescriptlang.org/tsconfig/#erasableSyntaxOnly
 *
 * Nota moderna (TypeScript 6 + Node.js 24):
 * Evitamos `enum` clásico porque genera código runtime y es rechazado por
 * `erasableSyntaxOnly: true`. El estándar moderno es un objeto `as const`
 * combinado con un tipo unión derivado.
 */

// 1. Reemplazo moderno de `enum`: objeto inmutable `as const` + tipo unión
export const UserRole = {
  Admin: 'admin',
  Editor: 'editor',
  Viewer: 'viewer',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

// 2. `satisfies`: valida la estructura SIN ensanchar (widen) los tipos literales
export const ROLE_PERMISSIONS = {
  admin: ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  viewer: ['read'],
} as const satisfies Record<UserRole, readonly string[]>;

// 3. Tupla inmutable (`readonly`)
export type Coordinate = readonly [lat: number, lng: number];

export function formatCoordinate([lat, lng]: Coordinate): string {
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
}

// 4. `unknown` obliga a hacer narrowing antes de operar (a diferencia de `any`)
export function parsePositiveAmount(input: unknown): number {
  if (typeof input === 'number') {
    if (!Number.isFinite(input) || input <= 0) {
      throw new RangeError('El monto numérico debe ser finito y mayor que 0.');
    }
    return input;
  }

  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (trimmed === '') {
      throw new RangeError('El monto no puede estar vacío.');
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      throw new RangeError(`Monto inválido: "${input}".`);
    }
    return parsed;
  }

  throw new TypeError(`Tipo no soportado para monto: ${typeof input}`);
}

// 5. `never` garantiza exhaustividad en tiempo de compilación
export function assertNever(value: never): never {
  throw new Error(`Caso no manejado: ${JSON.stringify(value)}`);
}

export function describeRole(role: UserRole): string {
  switch (role) {
    case UserRole.Admin:
      return 'Acceso total al sistema';
    case UserRole.Editor:
      return 'Puede leer y editar contenido';
    case UserRole.Viewer:
      return 'Solo lectura';
    default:
      return assertNever(role);
  }
}

const argv1 = (globalThis as { process?: { argv?: string[] } }).process?.argv?.[1];
if (argv1 && import.meta.url.endsWith(argv1)) {
  const buenosAires: Coordinate = [-34.6037, -58.3816];
  console.log('Coordenada:', formatCoordinate(buenosAires));
  console.log('Permisos admin:', ROLE_PERMISSIONS.admin.join(', '));
  console.log('Descripción:', describeRole(UserRole.Editor));
  console.log('Monto parseado:', parsePositiveAmount(' 149.90 '));
}
