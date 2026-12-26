/**
 * Lección 03.1 — `fetch()` nativo + `AbortSignal.timeout()` + helper `retry()`.
 *
 * Reemplaza el viejo `XMLHttpRequest` por la API estándar `fetch` integrada en Node.js y navegadores.
 * Esta lección levanta un servidor `node:http` local efímero para correr 100% offline.
 *
 * Documentación oficial:
 * - Fetch API (MDN):  https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
 * - AbortSignal:      https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static
 */

import { createServer } from "node:http";

export async function fetchJsonWithTimeout(url, timeoutMs = 1000) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} al consultar ${url}`);
  }
  return response.json();
}

export async function retry(fn, { attempts = 3, delayMs = 20 } = {}) {
  let lastError;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn(i);
    } catch (err) {
      lastError = err;
      if (i < attempts) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }
  throw lastError;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const server = createServer((req, res) => {
    if (req.url === "/products") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify([{ id: 1, title: "Barra Olímpica" }]));
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const { port } = server.address();
  try {
    const data = await fetchJsonWithTimeout(`http://127.0.0.1:${port}/products`, 500);
    console.log("Respuesta de fetch() local:", data);
  } finally {
    await new Promise((r) => server.close(r));
  }
}
