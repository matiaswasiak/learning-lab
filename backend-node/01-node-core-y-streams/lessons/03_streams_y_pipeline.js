/**
 * Lección 03 — Streams, Backpressure y `pipeline` (`node:stream/promises`).
 *
 * Documentación oficial:
 * - Stream Promises (`pipeline`): https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-options
 * - Web Streams API: https://nodejs.org/api/webstreams.html
 *
 * Por qué usar `pipeline()` en lugar de `.pipe()`:
 * `pipeline()` propaga errores y cierra/destruye automáticamente todos los streams
 * de la cadena, evitando fugas de memoria y file descriptors abiertos.
 */

import { Readable, Transform, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// Filtra y normaliza líneas de logs en streaming (O(1) memoria por línea)
export async function filterErrorLogs(lines) {
  const collected = [];

  const source = Readable.from(lines, { objectMode: true });

  const parseAndFilter = new Transform({
    objectMode: true,
    transform(line, _encoding, callback) {
      const trimmed = String(line).trim();
      if (trimmed.startsWith('ERROR:')) {
        this.push(trimmed.slice('ERROR:'.length).trim().toUpperCase());
      }
      callback();
    },
  });

  const sink = new Writable({
    objectMode: true,
    write(chunk, _encoding, callback) {
      collected.push(chunk);
      callback();
    },
  });

  await pipeline(source, parseAndFilter, sink);
  return collected;
}

// Ejemplo equivalente con Web Streams API (estándar compartido con Fetch / Edge / Browsers)
export async function uppercaseWithWebStreams(chunks) {
  const readable = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(chunk);
      }
      controller.close();
    },
  });

  const upperTransform = new TransformStream({
    transform(chunk, controller) {
      controller.enqueue(String(chunk).toUpperCase());
    },
  });

  const result = [];
  for await (const chunk of readable.pipeThrough(upperTransform)) {
    result.push(chunk);
  }
  return result;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  const sampleLogs = [
    'INFO: server started',
    'ERROR: database timeout',
    'WARN: cache miss',
    'ERROR: invalid payload',
  ];
  console.log('Errores filtrados (Node pipeline):', await filterErrorLogs(sampleLogs));
  console.log('Web Streams:', await uppercaseWithWebStreams(['node', 'streams']));
}
