/**
 * Declaraciones mínimas para `node:test` y `node:assert/strict` cuando se ejecuta
 * `tsc --noEmit` sin instalar `@types/node` en `node_modules`.
 * Referencia oficial: https://nodejs.org/api/test.html
 */

declare module 'node:test' {
  export interface TestContext {
    readonly name: string;
    test(name: string, fn: (t: TestContext) => void | Promise<void>): Promise<void>;
  }

  export function describe(
    name: string,
    fn: () => void | Promise<void>,
  ): Promise<void>;

  export function it(
    name: string,
    fn: (t: TestContext) => void | Promise<void>,
  ): Promise<void>;

  export function test(
    name: string,
    fn: (t: TestContext) => void | Promise<void>,
  ): Promise<void>;
}

declare module 'node:assert/strict' {
  function assert(value: unknown, message?: string | Error): asserts value;

  namespace assert {
    function equal<T>(actual: unknown, expected: T, message?: string | Error): asserts actual is T;
    function notEqual(actual: unknown, expected: unknown, message?: string | Error): void;
    function deepEqual<T>(actual: unknown, expected: T, message?: string | Error): asserts actual is T;
    function ok(value: unknown, message?: string | Error): asserts value;
    function match(value: string, regExp: RegExp, message?: string | Error): void;
    function throws(
      block: () => unknown,
      error?: RegExp | (new (...args: never[]) => Error) | ((err: unknown) => boolean),
      message?: string | Error,
    ): void;
    function rejects(
      block: Promise<unknown> | (() => Promise<unknown>),
      error?: RegExp | (new (...args: never[]) => Error) | ((err: unknown) => boolean),
      message?: string | Error,
    ): Promise<void>;
  }

  export default assert;
}
