/**
 * Lección 02 — `EventEmitter`, `Buffer` vs `Uint8Array` y codificación UTF-8/Base64URL.
 *
 * Documentación oficial:
 * - Events: https://nodejs.org/api/events.html
 * - Buffer: https://nodejs.org/api/buffer.html
 */

import { EventEmitter } from 'node:events';

export class JobBus extends EventEmitter {
  #history = [];

  dispatch(jobName, payload) {
    if (!jobName || typeof jobName !== 'string') {
      this.emit('error', new TypeError('jobName debe ser un string no vacío.'));
      return false;
    }
    const event = { jobName, payload, timestamp: new Date().toISOString() };
    this.#history.push(event);
    this.emit('job:queued', event);
    return true;
  }

  get history() {
    return [...this.#history];
  }
}

// `Buffer` extiende `Uint8Array`; para código portable entre Node y navegador, preferir TextEncoder/Decoder.
export function encodeBase64Url(text) {
  return Buffer.from(text, 'utf-8').toString('base64url');
}

export function decodeBase64Url(encoded) {
  return Buffer.from(encoded, 'base64url').toString('utf-8');
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  const bus = new JobBus();
  bus.on('job:queued', (ev) => console.log('Evento recibido:', ev.jobName, ev.payload));
  bus.on('error', (err) => console.error('Error controlado en bus:', err.message));

  bus.dispatch('send-email', { to: 'dev@example.com' });
  const encoded = encodeBase64Url('Node.js 24 + UTF-8: ñáéíóú');
  console.log('Base64URL:', encoded, '->', decodeBase64Url(encoded));
}
