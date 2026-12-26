/**
 * Proyecto Shop Cart — Reducer inmutable del e-commerce (refactorización de `curso-react-vite-tailwindCSS`).
 */

import { randomUUID } from 'node:crypto';

export const initialShopState = Object.freeze({
  cart: [],
  orders: [],
  searchQuery: '',
  selectedCategory: 'all',
});

export function selectCartTotal(cart) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return Number(total.toFixed(2));
}

export function filterProducts(products, { searchQuery = '', selectedCategory = 'all' }) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesQuery =
      normalizedQuery === '' || product.title.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}

export function shopReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find((item) => item.id === action.product.id);
      const nextCart = existing
        ? state.cart.map((item) =>
            item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...state.cart, { ...action.product, quantity: 1 }];
      return { ...state, cart: nextCart };
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.productId),
      };

    case 'SET_FILTER':
      return {
        ...state,
        searchQuery: action.searchQuery ?? state.searchQuery,
        selectedCategory: action.selectedCategory ?? state.selectedCategory,
      };

    case 'CHECKOUT': {
      if (state.cart.length === 0) {
        throw new Error('No se puede hacer checkout con el carrito vacío.');
      }
      const order = {
        id: randomUUID(),
        createdAt: new Date().toISOString(),
        items: structuredClone(state.cart),
        totalItems: state.cart.reduce((acc, item) => acc + item.quantity, 0),
        totalPrice: selectCartTotal(state.cart),
      };
      return {
        ...state,
        cart: [],
        orders: [...state.orders, order],
      };
    }

    default:
      return state;
  }
}
