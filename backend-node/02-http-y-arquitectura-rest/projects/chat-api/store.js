/**
 * Capa Store — Repositorio asíncrono en memoria (contrato intercambiable por MongoDB/Mongoose).
 */

import { randomUUID } from 'node:crypto';

export class InMemoryChatStore {
  #users = new Map();
  #chats = new Map();
  #messages = new Map();

  async createUser({ name }) {
    const user = { id: randomUUID(), name, createdAt: new Date().toISOString() };
    this.#users.set(user.id, user);
    return structuredClone(user);
  }

  async findUserById(id) {
    const user = this.#users.get(id);
    return user ? structuredClone(user) : null;
  }

  async listUsers() {
    return Array.from(this.#users.values(), (u) => structuredClone(u));
  }

  async createChat({ userIds }) {
    const chat = { id: randomUUID(), userIds: [...userIds], createdAt: new Date().toISOString() };
    this.#chats.set(chat.id, chat);
    return structuredClone(chat);
  }

  async findChatById(id) {
    const chat = this.#chats.get(id);
    return chat ? structuredClone(chat) : null;
  }

  async listChatsByUser(userId) {
    return Array.from(this.#chats.values())
      .filter((c) => !userId || c.userIds.includes(userId))
      .map((c) => structuredClone(c));
  }

  async createMessage({ chatId, userId, text }) {
    const message = {
      id: randomUUID(),
      chatId,
      userId,
      text,
      createdAt: new Date().toISOString(),
    };
    this.#messages.set(message.id, message);
    return structuredClone(message);
  }

  async listMessages({ chatId, userId } = {}) {
    return Array.from(this.#messages.values())
      .filter((m) => (!chatId || m.chatId === chatId) && (!userId || m.userId === userId))
      .map((m) => structuredClone(m));
  }

  async updateMessageText(id, text) {
    const existing = this.#messages.get(id);
    if (!existing) return null;
    const updated = { ...existing, text, updatedAt: new Date().toISOString() };
    this.#messages.set(id, updated);
    return structuredClone(updated);
  }

  async deleteMessage(id) {
    return this.#messages.delete(id);
  }
}
