import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  appointmentsReducer,
  initialAppointmentsState,
  validateAppointment,
} from '../projects/citas-veterinaria/store.js';
import {
  filterProducts,
  initialShopState,
  selectCartTotal,
  shopReducer,
} from '../projects/shop-cart/store.js';

describe('01-react-19', () => {
  it('gestiona CRUD y validación en el reducer de Citas Veterinaria', () => {
    const invalid = validateAppointment({ petName: '', email: 'mal' });
    assert.equal(invalid.valid, false);

    let state = appointmentsReducer(initialAppointmentsState, {
      type: 'ADD',
      payload: {
        id: 'cita-1',
        petName: 'Luna',
        ownerName: 'Matías',
        email: 'MATIAS@EXAMPLE.COM',
        date: '2026-05-10',
        symptoms: 'Control anual',
      },
    });
    assert.equal(state.items.length, 1);
    assert.equal(state.items[0].email, 'matias@example.com');

    state = appointmentsReducer(state, {
      type: 'UPDATE',
      payload: { ...state.items[0], symptoms: 'Vacunación completa' },
    });
    assert.equal(state.items[0].symptoms, 'Vacunación completa');

    state = appointmentsReducer(state, { type: 'REMOVE', id: 'cita-1' });
    assert.equal(state.items.length, 0);
  });

  it('gestiona carrito, filtros y checkout inmutable en Shop Cart', () => {
    const catalog = [
      { id: 'p1', title: 'Auriculares Studio', category: 'electronics', price: 120.5 },
      { id: 'p2', title: 'Buzo Oversize', category: 'clothes', price: 45 },
    ];

    assert.equal(filterProducts(catalog, { searchQuery: 'buzo' }).length, 1);
    assert.equal(filterProducts(catalog, { selectedCategory: 'electronics' }).length, 1);

    let state = shopReducer(initialShopState, { type: 'ADD_TO_CART', product: catalog[0] });
    state = shopReducer(state, { type: 'ADD_TO_CART', product: catalog[0] });
    state = shopReducer(state, { type: 'ADD_TO_CART', product: catalog[1] });
    assert.equal(selectCartTotal(state.cart), 286);

    state = shopReducer(state, { type: 'CHECKOUT' });
    assert.equal(state.cart.length, 0);
    assert.equal(state.orders.length, 1);
    assert.equal(state.orders[0].totalItems, 3);
    assert.equal(state.orders[0].totalPrice, 286);

    assert.throws(() => shopReducer(state, { type: 'CHECKOUT' }), /carrito vacío/);
  });
});
