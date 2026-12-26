/**
 * Suite demostrativa del test runner nativo de Node.js (`node:test` + `node:assert/strict`).
 *
 * Documentación oficial:
 * - node:test:   https://nodejs.org/api/test.html
 * - node:assert: https://nodejs.org/api/assert.html
 */

import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { isPalindrome, pickRandomCity, reverseString } from "../src/strings.js";
import { notifyUser } from "../src/service.js";

describe("Strings utilities", () => {
  it("invierte cadenas incluyendo emojis/Unicode", () => {
    assert.equal(reverseString("Hola"), "aloH");
    assert.equal(reverseString("🇦🇷"), "🇷🇦");
  });

  it("lanza TypeError si no recibe un string", () => {
    assert.throws(() => reverseString(123), TypeError);
  });

  it("detecta palíndromos ignorando espacios y mayúsculas", () => {
    assert.equal(isPalindrome("Anita lava la tina"), true);
    assert.equal(isPalindrome("JavaScript"), false);
  });

  it("pickRandomCity es determinístico al inyectar rng", () => {
    const cities = ["Buenos Aires", "Bogotá", "Lima", "Montevideo"];
    assert.equal(pickRandomCity(cities, () => 0), "Buenos Aires");
    assert.equal(pickRandomCity(cities, () => 0.99), "Montevideo");
  });
});

describe("Mocks y tests asíncronos con node:test", () => {
  it("invoca el notificador exactamente una vez con el mensaje sanitizado", async () => {
    const fakeNotifier = mock.fn(async () => "msg-001");

    const result = await notifyUser("u-1", "  Hola mundo  ", fakeNotifier);

    assert.deepEqual(result, { delivered: true, receipt: "msg-001" });
    assert.equal(fakeNotifier.mock.callCount(), 1);
    assert.deepEqual(fakeNotifier.mock.calls[0].arguments, [
      { userId: "u-1", message: "Hola mundo" },
    ]);
  });

  it("rechaza con error si falta el mensaje", async () => {
    const fakeNotifier = mock.fn();
    await assert.rejects(() => notifyUser("u-1", "   ", fakeNotifier), /obligatorios/);
    assert.equal(fakeNotifier.mock.callCount(), 0);
  });
});
