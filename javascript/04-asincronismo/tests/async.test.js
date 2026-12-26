import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";

import {
  fetchJsonWithTimeout,
  retry,
} from "../lessons/03_http_and_fetch/01_fetch_and_timeouts.js";

describe("Asincronismo, fetch y AbortSignal.timeout", () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createServer((req, res) => {
      if (req.url === "/fast") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
      } else if (req.url === "/slow") {
        setTimeout(() => {
          if (!res.writableEnded) {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ ok: true }));
          }
        }, 300);
      } else {
        res.writeHead(500);
        res.end();
      }
    });
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((r) => server.close(r));
  });

  it("resuelve JSON cuando responde dentro del timeout", async () => {
    const data = await fetchJsonWithTimeout(`${baseUrl}/fast`, 500);
    assert.deepEqual(data, { ok: true });
  });

  it("lanza error en respuestas HTTP 500", async () => {
    await assert.rejects(() => fetchJsonWithTimeout(`${baseUrl}/error`, 500), /HTTP 500/);
  });

  it("aborta con TimeoutError si el servidor excede AbortSignal.timeout", async () => {
    await assert.rejects(
      () => fetchJsonWithTimeout(`${baseUrl}/slow`, 40),
      (err) => err.name === "TimeoutError" || err.name === "AbortError"
    );
  });

  it("retry() reintenta hasta tener éxito", async () => {
    let tries = 0;
    const result = await retry(
      () => {
        tries += 1;
        if (tries < 3) throw new Error("transitorio");
        return "listo";
      },
      { attempts: 3, delayMs: 5 }
    );
    assert.equal(result, "listo");
    assert.equal(tries, 3);
  });
});
