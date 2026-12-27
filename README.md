# Learning Lab — Base de Conocimiento y Proyectos de Ingeniería

Repositorio vivo de aprendizaje, notas estructuradas y proyectos prácticos de **Matías Wasiak**.  
Diseñado como **fuente de verdad técnica** alineada con la documentación oficial vigente de cada lenguaje y herramienta, con código ejecutable, arquitectura limpia y tests unitarios.

> **Note for English-speaking visitors:** This repository's study guides, technical wiki, and web portal ([matiaswasiak.github.io/learning-lab](https://matiaswasiak.github.io/learning-lab/)) are written in **Spanish**.

> **Nota para colaboradores y agentes de IA:** antes de agregar o modificar cualquier curso, leer obligatoriamente [`AGENTS.md`](./AGENTS.md).

---

## Mapa de Tracks y Progreso

| Track | Carpeta | Cursos / Contenido | Estado |
|---|---|---|---|
| **Python 3.14** | [`python/`](./python/README.md) | `01-fundamentos`, `02-intermedio`, `03-poo` | ✅ Completado (Oleada 1) |
| **JavaScript (ES2025+)** | [`javascript/`](./javascript/README.md) | `01-fundamentos`, `02-ecmascript-y-scope`, `03-arrays-y-estructuras`, `04-asincronismo`, `05-poo`, `06-testing` | ✅ Completado (Oleada 2) |
| **TypeScript 6.0** | [`typescript/`](./typescript/README.md) | `01-fundamentos`, `02-tipado-avanzado-y-genericos`, `03-arquitectura-y-proyectos` | ✅ Completado (Oleada 3) |
| **Backend Node.js 24** | [`backend-node/`](./backend-node/README.md) | `01-node-core-y-streams`, `02-http-y-arquitectura-rest`, `03-autenticacion-y-seguridad`, `04-graphql-y-crm` | ✅ Completado (Oleada 3) |
| **Frontend Web (HTML5/CSS)** | [`frontend-web/`](./frontend-web/README.md) | `01-html5-semantico-y-accesibilidad`, `02-layout-moderno-grid-flexbox-y-container-queries`, `03-arquitectura-css-animaciones-y-preprocesadores` | ✅ Completado (Oleada 4) |
| **Frameworks** | [`frameworks/`](./frameworks/README.md) | `01-react-19`, `02-nextjs-app-router`, `03-react-native-expo`, `04-threejs-3d` | ✅ Completado (Oleada 4) |
| **Java 25 LTS** | [`java/`](./java/README.md) | `01-fundamentos-y-poo`, `02-estructuras-de-datos`, `03-caja-registradora` | ✅ Completado (Oleada 5) |
| **Bootcamp SoyHenry** | [`bootcamp-henry/`](./bootcamp-henry/README.md) | `01-algoritmos-y-fundamentos`, `02-pi-pokemon` (proyecto final individual) | ✅ Completado (Oleada 5) |
| **Wiki de Ingeniería** | [`wiki/`](./wiki/README.md) | `01-git-y-github`, `02-arquitectura-y-calidad`, `03-cs-algoritmos-y-redes`, `04-automatizaciones`, `05-web-js-y-react`, `06-otros-lenguajes` | ✅ Completado (24 cursos) |
| **Docker** | [`docker/`](./docker/) | Contenedores, Multi-stage builds, Docker Compose, Redes | 🗺️ Futuro |
| **AWS & Cloud** | [`aws/`](./aws/) | IAM, S3, Lambda, Redes, Infraestructura como Código | 🗺️ Futuro |

---

## Track Activo: Python 3.14 (`python/`)

Cada curso es un módulo independiente con su propio `pyproject.toml`, entorno gestionado con [`uv`](https://docs.astral.sh/uv/), lecciones ejecutables y suite de tests con `unittest`.

| # | Curso | Temas principales | Proyectos incluidos | Tests |
|---|---|---|---|---|
| 01 | [`python/01-fundamentos`](./python/01-fundamentos/README.md) | Sintaxis, tipos, operadores (walrus), `match/case`, bucles, funciones, archivos y errores | **Gestor de Tareas**, **Máquina de Café** | `unittest` |
| 02 | [`python/02-intermedio`](./python/02-intermedio/README.md) | Sets, comprehensions, LEGB, `map`/`filter`/`reduce`, stdlib, iteradores/generadores, PEP 758, CSV | **Piedra, Papel o Tijera**, **Población Mundial (CSV + matplotlib)** | `unittest` |
| 03 | [`python/03-poo`](./python/03-poo/README.md) | Clases, encapsulación (`@property`), herencia, polimorfismo, `ABC`, `Protocol`, `@classmethod`/`@staticmethod`, persistencia JSON | **Sistema de Biblioteca POO** | `unittest` |

### Cómo correr cualquier curso de Python

```bash
# Ejemplo con 01-fundamentos
cd python/01-fundamentos
uv sync
uv run python -m unittest discover -s tests -v

# Ejemplo con 02-intermedio
cd python/02-intermedio
uv sync
uv run python -m unittest discover -s tests -v
uv run python -m projects.world_population --country Argentina

# Ejemplo con 03-poo
cd python/03-poo
uv sync
uv run python -m unittest discover -s tests -v
uv run python -m library --demo
```

---

## Track Activo: JavaScript Moderno (`javascript/`)

6 módulos en **ESM nativo (Node.js 24)** con características ES2023–ES2025 (`Set` methods, `Object.groupBy`, `toSorted`, `structuredClone`, `Promise.withResolvers`, `AbortSignal.timeout`) y **22 tests con `node:test`** (cero dependencias externas).

```bash
cd javascript
node --test "*/tests/*.test.js"
```

---

## Track Activo: TypeScript 6.0 (`typescript/`)

3 módulos en **TypeScript 6.0 estricto** (`strict`, `erasableSyntaxOnly`, `verbatimModuleSyntax`) ejecutables nativamente en **Node.js 24** sin compilación previa, incluyendo los proyectos **Car Dealership** y **Pokédex** (`HttpAdapter` + paginación + caché) y **8 tests con `node:test`**.

```bash
cd typescript
tsc --noEmit
node --test "*/tests/*.test.ts"
```

---

## Track Activo: Backend Node.js 24 (`backend-node/`)

4 módulos en **ESM nativo (`node:*`)** con cero dependencias externas: Node Core/Streams (`pipeline` + Web Streams), **Chat API** REST por capas (`node:http` con protección `413`), **Auth Service** (`scrypt` + `timingSafeEqual` + JWT HS256 + rotación de refresh tokens + RBAC + rate limit) y **CRM GraphQL** (SDL + DataLoader N+1 + stock atómico), validados con **11 tests de integración**.

```bash
cd backend-node
node --test "*/tests/*.test.js"
```

---

## Track Activo: Frontend Web Moderno (`frontend-web/`)

3 módulos de HTML5 semántico/WCAG 2.2 y CSS Baseline 2025/2026 (`Popover API`, Grid intrínseco, `subgrid`, Container Queries `@container`, `:has()`, `@layer`, Native Nesting, Anchor Positioning, `prefers-reduced-motion` y Dart Sass `@use`), validados con **6 tests con `node:test`**.

```bash
cd frontend-web
node --test "*/tests/*.test.js"
```

---

## Track Activo: Frameworks (`frameworks/`)

4 módulos con arquitectura desacoplada (lógica pura de dominio testeable + patrones oficiales 2026): **React 19** (`useActionState`, `useOptimistic`, `use`), **Next.js App Router** (RSC + Server Actions + `revalidateTag`), **React Native / Expo** (New Architecture Fabric + TurboModules) y **Three.js** (`WebGPURenderer`, TSL y `.dispose()`), validados con **8 tests con `node:test`**.

```bash
cd frameworks
node --test "*/tests/*.test.js"
```

---

## Track Activo: Java 25 LTS (`java/`)

3 módulos ejecutables directamente con **OpenJDK 25 (JEP 458)** usando `record`, `sealed interface`, Pattern Matching en `switch`, genéricos y `BigDecimal` (Monedero, Interés Compuesto, Estructuras de Datos y **Caja Registradora**), validados con **11 assertions (`java -ea`)**.

```bash
cd java
java -ea 01-fundamentos-y-poo/tests/FundamentosTest.java
java -ea 02-estructuras-de-datos/tests/EstructurasTest.java
java -ea 03-caja-registradora/tests/CajaRegistradoraTest.java
```

---

## Track Activo: Bootcamp SoyHenry (`bootcamp-henry/`)

Síntesis de algoritmos/estructuras de datos (`FT-M1`) y versión modernizada, limpia y ejecutable offline del proyecto final individual de graduación **[`PI-Pokemon`](./bootcamp-henry/02-pi-pokemon/README.md)** (2022 → 2026), validados con **3 tests con `node:test`**.

```bash
cd bootcamp-henry
node --test "*/tests/*.test.js"
```

---

## Convención de estructura

Todos los cursos siguen el mismo esquema base (plantilla en [`_templates/course-template/`](./_templates/course-template/)):

```text
<track>/<NN>-<nombre-curso>/
├── README.md            # Guía de estudio, índice y comandos del curso
├── pyproject.toml       # (o package.json / compose.yaml / pom.xml según el stack)
├── lessons/             # Scripts numerados por tema, con enlaces a docs oficiales
├── projects/            # Proyectos prácticos separando lógica de dominio y CLI/UI
└── tests/               # Tests automatizados
```

---

## Portal web de estudio (GitHub Pages)
Todo el contenido de este repositorio se publica automáticamente como portal web navegable con buscador, modo oscuro y diagramas Mermaid mediante **MkDocs Material + GitHub Actions**:

* **Sitio en vivo:** [https://matiaswasiak.github.io/learning-lab/](https://matiaswasiak.github.io/learning-lab/)
