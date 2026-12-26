import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  ROLE_PERMISSIONS,
  UserRole,
  describeRole,
  formatCoordinate,
  parsePositiveAmount,
} from '../lessons/01_tipos_basicos_y_narrowing.ts';
import {
  describePayment,
  isUserProfile,
  parseUserProfile,
} from '../lessons/02_interfaces_types_y_uniones.ts';

describe('01-fundamentos', () => {
  it('mantiene literales con `as const` y `satisfies`', () => {
    assert.deepEqual(ROLE_PERMISSIONS.admin, ['read', 'write', 'delete']);
    assert.equal(describeRole(UserRole.Viewer), 'Solo lectura');
    assert.equal(formatCoordinate([-34.60372, -58.38159]), '-34.6037, -58.3816');
  });

  it('valida y estrecha `unknown` en parsePositiveAmount', () => {
    assert.equal(parsePositiveAmount(42.5), 42.5);
    assert.equal(parsePositiveAmount(' 100 '), 100);
    assert.throws(() => parsePositiveAmount(0), RangeError);
    assert.throws(() => parsePositiveAmount('-10'), RangeError);
    assert.throws(() => parsePositiveAmount('   '), RangeError);
    assert.throws(() => parsePositiveAmount({}), TypeError);
  });

  it('maneja uniones discriminadas y type guards con Result<T, E>', () => {
    assert.equal(
      describePayment({ kind: 'transfer', cbu: '0000003100012345678901' }),
      'Transferencia bancaria (CBU ***8901)',
    );

    const valid = parseUserProfile({
      id: 'u1',
      createdAt: '2026-01-01T00:00:00Z',
      email: 'matias@example.dev',
      name: 'Matías',
    });
    assert.equal(valid.ok, true);
    if (valid.ok) {
      assert.equal(valid.value.name, 'Matías');
    }

    const badEmail = parseUserProfile({
      id: 'u2',
      createdAt: '2026-01-01T00:00:00Z',
      email: 'invalido',
      name: 'Test',
    });
    assert.equal(badEmail.ok, false);
    assert.equal(isUserProfile({ id: 123 }), false);
  });
});
