/**
 * Capa App/Router — Ensambla `store -> controller -> http.Server`.
 */

import { createServer } from 'node:http';

import {
  HttpError,
  hardenHttpServer,
  readJsonBody,
} from '../../lessons/01_http_server_y_limites.js';
import { ChatController } from './controller.js';
import { sendError, sendSuccess } from './network/response.js';
import { InMemoryChatStore } from './store.js';

export function createChatServer({ maxBodyBytes = 32 * 1024, store = new InMemoryChatStore() } = {}) {
  const controller = new ChatController(store);

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const { pathname, searchParams } = url;
      const method = req.method ?? 'GET';

      // Healthcheck
      if (method === 'GET' && pathname === '/health') {
        return sendSuccess(res, 200, { status: 'ok' });
      }

      // Users
      if (pathname === '/api/users' && method === 'POST') {
        const body = await readJsonBody(req, maxBodyBytes);
        const user = await controller.registerUser(body.name);
        return sendSuccess(res, 201, user);
      }
      if (pathname === '/api/users' && method === 'GET') {
        return sendSuccess(res, 200, await controller.listUsers());
      }

      // Chats
      if (pathname === '/api/chats' && method === 'POST') {
        const body = await readJsonBody(req, maxBodyBytes);
        const chat = await controller.createChat(body.userIds);
        return sendSuccess(res, 201, chat);
      }
      if (pathname === '/api/chats' && method === 'GET') {
        const userId = searchParams.get('userId') ?? undefined;
        return sendSuccess(res, 200, await controller.listChats(userId));
      }

      // Messages
      if (pathname === '/api/messages' && method === 'POST') {
        const body = await readJsonBody(req, maxBodyBytes);
        const msg = await controller.postMessage(body);
        return sendSuccess(res, 201, msg);
      }
      if (pathname === '/api/messages' && method === 'GET') {
        const filters = {
          chatId: searchParams.get('chatId') ?? undefined,
          userId: searchParams.get('userId') ?? undefined,
        };
        return sendSuccess(res, 200, await controller.listMessages(filters));
      }

      const messageMatch = /^\/api\/messages\/([^/]+)$/.exec(pathname);
      if (messageMatch) {
        const messageId = messageMatch[1];
        if (method === 'PATCH') {
          const body = await readJsonBody(req, maxBodyBytes);
          const updated = await controller.editMessage(messageId, body.text);
          return sendSuccess(res, 200, updated);
        }
        if (method === 'DELETE') {
          const result = await controller.removeMessage(messageId);
          return sendSuccess(res, 200, result);
        }
      }

      return sendError(res, 404, `Ruta no encontrada: ${method} ${pathname}`);
    } catch (err) {
      if (err instanceof HttpError) {
        return sendError(res, err.statusCode, err.message);
      }
      return sendError(res, 500, 'Error interno del servidor.');
    }
  });

  return hardenHttpServer(server);
}
