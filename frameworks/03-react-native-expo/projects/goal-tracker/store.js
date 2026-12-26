/**
 * Proyecto Goal Tracker — Lógica de estado pura de `RNCourse`.
 */

import { randomUUID } from 'node:crypto';

export function addGoal(goals, text) {
  const normalized = String(text ?? '').trim();
  if (normalized.length === 0) {
    throw new Error('El objetivo no puede estar vacío.');
  }
  return [...goals, { id: randomUUID(), text: normalized, done: false }];
}

export function toggleGoal(goals, id) {
  return goals.map((goal) => (goal.id === id ? { ...goal, done: !goal.done } : goal));
}

export function removeGoal(goals, id) {
  return goals.filter((goal) => goal.id !== id);
}
