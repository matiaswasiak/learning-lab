/**
 * Capa Controller — Reglas de negocio y validación de dominio del Chat API.
 */

import { HttpError } from '../../lessons/01_http_server_y_limites.js';

export class ChatController {
  #store;

  constructor(store) {
    this.#store = store;
  }

  async registerUser(name) {
    if (typeof name !== 'string' || name.trim().length < 2) {
      throw new HttpError(400, 'El nombre de usuario debe tener al menos 2 caracteres.');
    }
    return this.#store.createUser({ name: name.trim() });
  }

  async listUsers() {
    return this.#store.listUsers();
  }

  async createChat(userIds) {
    if (!Array.isArray(userIds) || userIds.length < 2) {
      throw new HttpError(400, 'Un chat requiere al menos 2 userIds.');
    }
    const uniqueIds = [...new Set(userIds)];
    for (const userId of uniqueIds) {
      const user = await this.#store.findUserById(userId);
      if (!user) {
        throw new HttpError(404, `Usuario "${userId}" no encontrado.`);
      }
    }
    return this.#store.createChat({ userIds: uniqueIds });
  }

  async listChats(userId) {
    return this.#store.listChatsByUser(userId);
  }

  async postMessage({ chatId, userId, text }) {
    if (typeof text !== 'string' || text.trim().length === 0) {
      throw new HttpError(400, 'El mensaje no puede estar vacío.');
    }
    const chat = await this.#store.findChatById(chatId);
    if (!chat) {
      throw new HttpError(404, `Chat "${chatId}" no encontrado.`);
    }
    if (!chat.userIds.includes(userId)) {
      throw new HttpError(403, 'El usuario no pertenece a este chat.');
    }
    return this.#store.createMessage({ chatId, userId, text: text.trim() });
  }

  async listMessages(filters) {
    return this.#store.listMessages(filters);
  }

  async editMessage(id, text) {
    if (typeof text !== 'string' || text.trim().length === 0) {
      throw new HttpError(400, 'El nuevo texto no puede estar vacío.');
    }
    const updated = await this.#store.updateMessageText(id, text.trim());
    if (!updated) {
      throw new HttpError(404, `Mensaje "${id}" no encontrado.`);
    }
    return updated;
  }

  async removeMessage(id) {
    const deleted = await this.#store.deleteMessage(id);
    if (!deleted) {
      throw new HttpError(404, `Mensaje "${id}" no encontrado.`);
    }
    return { deleted: true, id };
  }
}
