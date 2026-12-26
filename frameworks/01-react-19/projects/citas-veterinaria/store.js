/**
 * Proyecto Citas Veterinaria — Reducer puro y validación (refactorización de `citas-react`).
 * Separar el reducer de los componentes permite testear toda la lógica sin DOM.
 */

import { randomUUID } from 'node:crypto';

export const initialAppointmentsState = Object.freeze({
  items: [],
  editingId: null,
});

export function validateAppointment(input) {
  const errors = {};
  if (!input?.petName?.trim()) errors.petName = 'El nombre de la mascota es obligatorio.';
  if (!input?.ownerName?.trim()) errors.ownerName = 'El propietario es obligatorio.';
  if (!input?.email?.includes('@')) errors.email = 'El email es inválido.';
  if (!input?.date?.trim()) errors.date = 'La fecha es obligatoria.';
  if (!input?.symptoms?.trim()) errors.symptoms = 'Describe los síntomas.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function appointmentsReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const check = validateAppointment(action.payload);
      if (!check.valid) {
        throw new Error(Object.values(check.errors)[0]);
      }
      const created = {
        id: action.payload.id ?? randomUUID(),
        petName: action.payload.petName.trim(),
        ownerName: action.payload.ownerName.trim(),
        email: action.payload.email.trim().toLowerCase(),
        date: action.payload.date.trim(),
        symptoms: action.payload.symptoms.trim(),
      };
      return { ...state, items: [...state.items, created], editingId: null };
    }

    case 'UPDATE': {
      const check = validateAppointment(action.payload);
      if (!check.valid) {
        throw new Error(Object.values(check.errors)[0]);
      }
      const nextItems = state.items.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              petName: action.payload.petName.trim(),
              ownerName: action.payload.ownerName.trim(),
              email: action.payload.email.trim().toLowerCase(),
              date: action.payload.date.trim(),
              symptoms: action.payload.symptoms.trim(),
            }
          : item,
      );
      return { ...state, items: nextItems, editingId: null };
    }

    case 'REMOVE':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
        editingId: state.editingId === action.id ? null : state.editingId,
      };

    case 'SELECT_EDIT':
      return { ...state, editingId: action.id };

    default:
      return state;
  }
}
