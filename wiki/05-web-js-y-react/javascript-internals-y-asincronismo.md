# JavaScript Interno, Event Loop, Web APIs y Patrones de Diseño

Guía consolidada de los fundamentos profundos de **JavaScript** (motor V8, carga de scripts, Scope/Closures, `this`, Prototype Chain, Event Loop, Web APIs y Patrones GoF), actualizada a **ES2025 / Node.js 24** y enlazada al código ejecutable del track [`javascript/`](../../javascript/README.md).

*Documentación oficial:* [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [MDN Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop) · [MDN Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)

---

## 1. Carga de Scripts en el Navegador y Pipeline del Motor V8

* `<script>` clásico bloquea el parsing del HTML hasta descargar y ejecutar.
* `<script async>` descarga en paralelo y pausa el HTML apenas termina de bajar (orden no garantizado).
* `<script defer>` y **`<script type="module">`** descargan en paralelo y ejecutan en orden al finalizar el HTML, justo antes de `DOMContentLoaded` (`type="module"` además activa `'use strict'` y *Module Scope* aislado).

```mermaid
flowchart LR
    Src["Código JS"] --> Parser["Parser\n(Tokens -> AST)"]
    Parser -- "Error sintaxis" --> Err["SyntaxError"]
    Parser -- "AST válido" --> Ign["Ignition\n(Bytecode)"]
    Ign --> Exec["Ejecución"]
    Exec --> Prof["Profiler\n(Feedback tipos)"]
    Prof -- "Hot Function" --> Opt["Sparkplug / Maglev / TurboFan"]
    Opt --> MC["Machine Code\nOptimizado"]
    MC -. "Cambio de tipos (Deopt)" .-> Ign
```

> **Motores activos hoy:** **V8** (Chrome, Edge, Node.js, Deno), **SpiderMonkey** (Firefox) y **JavaScriptCore** (Safari, Bun). *(Chakra de Edge Legacy está descontinuado.)*

---

## 2. Scope, Closures, `this` y Prototype Chain

* **7 tipos primitivos en ES2025:** `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`. Preferir `const` por defecto, `let` para reasignaciones y evitar `var`.
* **Jerarquía de Scope:** Global (`globalThis`) → Module (ESM) → Function → Block (`let`/`const`).
* **Closures:** una función que recuerda su entorno léxico incluso después de que la función externa haya retornado. Para privacidad real en clases hoy se prefieren **campos privados nativos (`#count`)**.

### Reglas de `this` y `call` / `apply` / `bind`
1. Función suelta: `globalThis` en modo no estricto, `undefined` en `'use strict'` / ESM.
2. Método de objeto (`obj.fn()`): `this === obj` (al desestructurar/extraer el método se pierde el contexto).
3. Constructor (`new Clase()`): la nueva instancia creada.
4. **Arrow functions (`() => {}`):** no crean su propio `this`; lo heredan léxicamente del entorno y no pueden re-ligarse con `call`/`apply`/`bind`. En clases modernas, usar class fields arrow (`handleEvent = () => { ... }`) elimina el boilerplate `this.fn = this.fn.bind(this)`.
5. `call(ctx, a, b)` y `apply(ctx, [a, b])` ejecutan de inmediato fijando `this`; `bind(ctx, ...args)` devuelve una nueva función con `this` y argumentos parciales fijados (*currying*).

### Prototype Chain
```mermaid
flowchart TD
    Z["zelda (instancia Hero)\nname: 'Zelda'"] -- "[[Prototype]]" --> HP["Hero.prototype\nsaludar(), constructor"]
    H["class Hero / function Hero"] -- ".prototype" --> HP
    HP -- "[[Prototype]]" --> OP["Object.prototype\ntoString(), valueOf()"]
    OP -- "[[Prototype]]" --> N["null (fin de cadena -> undefined)"]
```
* Preferir `Object.getPrototypeOf(obj)` y `Object.hasOwn(obj, key)` (ES2022) en lugar de `__proto__` y `obj.hasOwnProperty(key)`.

---

## 3. Event Loop: Call Stack, Microtasks y Macrotasks

JavaScript ejecuta un solo hilo principal y logra concurrencia no bloqueante apoyándose en el entorno host (**Web APIs** en navegador / **libuv** en Node.js):

```mermaid
flowchart TD
    subgraph Runtime["JS Runtime (Single Thread)"]
        Heap["Memory Heap\n(Objetos y Closures)"]
        Stack["Call Stack (LIFO)"]
    end
    subgraph Host["Web APIs / libuv"]
        APIs["fetch, setTimeout, DOM Events, Observers"]
    end
    subgraph Queues["Colas de Tareas"]
        Micro["Microtask Queue (Alta prioridad)\nPromises, queueMicrotask, MutationObserver"]
        Macro["Macrotask Queue\nsetTimeout, I/O, UI Events"]
    end
    Stack -- "Operación async" --> APIs
    APIs -- "Promise resuelta" --> Micro
    APIs -- "Timer / Evento" --> Macro
    EL{{"Event Loop:\n¿Call Stack vacío?"}}
    Stack -.-> EL
    EL -- "1. Vaciar TODA la cola" --> Micro
    Micro --> Stack
    EL -- "2. Render (si aplica) y 1 tarea" --> Macro
    Macro --> Stack
```

### Evolución del asincronismo moderno
* **Evitar `XMLHttpRequest` y Callback Hell:** hoy `fetch()` es nativo tanto en navegadores como en Node.js 24, combinado con `async`/`await` y `try/catch/finally`.
* **Evitar *waterfalls* secuenciales:** cuando las peticiones son independientes, ejecutarlas en paralelo con `Promise.all()`, `Promise.allSettled()`, `Promise.any()` o `Promise.race()`.
* **Cancelación y timeouts modernos:** combinar `AbortController` con `AbortSignal.timeout(ms)` y `AbortSignal.any([signal1, signal2])`.

---

## 4. Proxy, Generators e Iterator Helpers (ES2025)

* **`Proxy` + `Reflect`:** interceptan lecturas, escrituras o invocaciones (`get`, `set`, `has`) sobre un objeto para validación, reactividad o logging.
* **Generators (`function*` / `yield`) y Async Generators (`async function*`):** producen valores bajo demanda (evaluación perezosa / secuencias infinitas) consumibles con `for...of` o `for await...of`.
* **ES2025 Iterator Helpers:** métodos perezosos directos sobre iteradores (`.map()`, `.filter()`, `.take()`, `.toArray()`) sin crear arrays intermedios.

---

## 5. Web APIs Modernas de Rendimiento y Offline

* **`IntersectionObserver`:** detecta de forma asíncrona cuándo un elemento entra o sale del *viewport* (`threshold`), reemplazando listeners costosos de `scroll` (lazy loading de imágenes, pausar video fuera de pantalla).
* **Page Visibility API (`visibilitychange`):** consulta `document.visibilityState === 'hidden'` para pausar multimedia, animaciones o polling cuando el usuario cambia de pestaña.
* **Service Workers:** proxy programable en hilo separado (sin acceso al DOM) que intercepta `fetch` y gestiona `Cache Storage` para experiencias offline / PWAs:

```mermaid
sequenceDiagram
    participant App as Página Web
    participant SW as Service Worker
    participant Cache as Cache Storage
    participant Net as Red / API
    App->>SW: fetch('/api/data')
    SW->>Cache: ¿Existe en caché?
    alt Cache Hit
        Cache-->>SW: Response cacheada
        SW-->>App: Respuesta inmediata (offline-ready)
    else Cache Miss
        SW->>Net: Request a red
        Net-->>SW: 200 OK
        SW->>Cache: Almacena copia
        SW-->>App: Respuesta fresca
    end
```

---

## 6. Patrones de Diseño en JavaScript (GoF)

* **Singleton:** una sola instancia compartida. En JavaScript moderno, un **ES Module (`export const service = ...`)** ya actúa naturalmente como singleton sin boilerplate de clases estáticas.
* **Observer:** un *Subject* gestiona suscriptores (`subscribe`/`unsubscribe`) y los notifica al cambiar de estado (base de `EventTarget`, DOM events y programación reactiva).
* **Decorator:** envuelve funciones u objetos para extender su comportamiento (logging, validación, caché) sin modificar la implementación original (composición funcional o TC39 Decorators).

> **Código ejecutable y tests en `learning-lab`:** [`javascript/02-ecmascript-y-scope`](../../javascript/02-ecmascript-y-scope/README.md) · [`javascript/04-asincronismo`](../../javascript/04-asincronismo/README.md) · [`javascript/05-poo`](../../javascript/05-poo/README.md)
