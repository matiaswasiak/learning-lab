import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { createChatServer } from '../projects/chat-api/app.js';

describe('02-http-y-arquitectura-rest (Chat API)', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createChatServer({ maxBodyBytes: 512 });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('ejecuta flujo completo de usuarios, chats y CRUD de mensajes', async () => {
    const u1Res = await fetch(`${baseUrl}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Ada' }),
    });
    assert.equal(u1Res.status, 201);
    assert.equal(u1Res.headers.get('x-content-type-options'), 'nosniff');
    const { data: ada } = await u1Res.json();

    const u2Res = await fetch(`${baseUrl}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Linus' }),
    });
    const { data: linus } = await u2Res.json();

    const chatRes = await fetch(`${baseUrl}/api/chats`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userIds: [ada.id, linus.id] }),
    });
    assert.equal(chatRes.status, 201);
    const { data: chat } = await chatRes.json();

    const msgRes = await fetch(`${baseUrl}/api/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatId: chat.id, userId: ada.id, text: 'Hola Linus' }),
    });
    assert.equal(msgRes.status, 201);
    const { data: msg } = await msgRes.json();

    const listRes = await fetch(`${baseUrl}/api/messages?chatId=${chat.id}`);
    const { data: messages } = await listRes.json();
    assert.equal(messages.length, 1);
    assert.equal(messages[0].text, 'Hola Linus');

    const patchRes = await fetch(`${baseUrl}/api/messages/${msg.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'Hola Linus (editado)' }),
    });
    assert.equal(patchRes.status, 200);
    const { data: edited } = await patchRes.json();
    assert.equal(edited.text, 'Hola Linus (editado)');

    const delRes = await fetch(`${baseUrl}/api/messages/${msg.id}`, { method: 'DELETE' });
    assert.equal(delRes.status, 200);
  });

  it('rechaza payloads excedidos con 413 y JSON malformado con 400', async () => {
    const hugeRes = await fetch(`${baseUrl}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'x'.repeat(1024) }),
    });
    assert.equal(hugeRes.status, 413);

    const badJsonRes = await fetch(`${baseUrl}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json',
    });
    assert.equal(badJsonRes.status, 400);
  });
});
