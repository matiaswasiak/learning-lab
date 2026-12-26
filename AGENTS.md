# AGENTS.md — Contrato de Gobernanza de `learning-lab`

Este documento define las **reglas obligatorias** para mantener `learning-lab` ordenado, consistente y seguro a lo largo del tiempo y entre múltiples sesiones o agentes de IA.

---

## 1. Reglas de oro (inmutables)

1. **No modificar cursos marcados como `✅ Completado`:**
   * Si un track o curso figura como `✅ Completado` en el `README.md` raíz, **no** se renombra, **no** se cambia su estructura de carpetas y **no** se reescriben sus lecciones salvo pedido explícito del usuario o corrección puntual de un bug.
2. **Aislamiento de entornos y dependencias:**
   * Nunca instalar dependencias globales para todo el monorepo.
   * Cada curso con dependencias mantiene su propio manifiesto aislado (`pyproject.toml` + `uv.lock`, `package.json`, `compose.yaml`, `pom.xml`, etc.).
3. **Fuente de verdad moderna (documentación oficial):**
   * Al crear o refactorizar un curso, verificar siempre la **documentación oficial vigente** del lenguaje o herramienta (ej. `docs.python.org/3/`, `developer.mozilla.org`, `react.dev`, `docs.docker.com`, `docs.aws.amazon.com`).
   * Cada archivo de lección debe incluir un encabezado/docstring con una explicación concisa y el enlace oficial al tema.
4. **Seguridad estricta (repositorio PÚBLICO):**
   * **Prohibido** commitear `.env`, claves de API, tokens, credenciales de AWS/DB, datos reales de clientes o archivos `*:Zone.Identifier`.
   * Antes de migrar cualquier repositorio privado histórico hacia `learning-lab`, escanear todos los archivos por secretos y copiar **solo código fuente limpio** (nunca importar historiales git viejos sin auditar).
   * No subir binarios pesados, `node_modules`, `.venv`, ni imágenes de salida generadas (> 2 MB).

---

## 2. Convenciones de nombres y carpetas

* **Tracks (nivel 1):** `kebab-case`, en inglés/estándar técnico (`python/`, `javascript/`, `typescript/`, `backend-node/`, `frontend-web/`, `frameworks/`, `java/`, `bootcamp-henry/`, `docker/`, `aws/`).
* **Cursos (nivel 2):** prefijo numérico de dos dígitos + `kebab-case`:
  * `python/01-fundamentos/`
  * `python/02-intermedio/`
  * `python/03-poo/`
* **Estructura interna estándar de un curso:**
  ```text
  <track>/<NN>-<curso>/
  ├── README.md        # Índice del curso, comandos y referencias oficiales
  ├── lessons/         # Subcarpetas `<NN>_<tema>/` con scripts `<NN>_<subtema>.py` (o .js/.ts)
  ├── projects/        # Proyectos prácticos separando lógica pura testeable de CLI/UI
  └── tests/           # Suite automatizada de tests
  ```
* **Nombres de archivos de código:**
  * Python: `snake_case.py` (paquetes con `__init__.py` y punto de entrada `__main__.py`).
  * JavaScript / TypeScript: `kebab-case` o `camelCase` consistente dentro del curso.
  * Java: `PascalCase.java` coincidiendo con el nombre de la clase pública.

---

## 3. Estándares por tecnología

### Python (`python/`)
* Versión objetivo: **Python 3.14+**, gestionado con `uv` (`[tool.uv] package = false` cuando el curso no se empaqueta como librería instalable, o layout `src/` cuando sí).
* Type hints modernos (`list[str]`, `dict[str, int]`, `X | None`), `pathlib.Path` para toda ruta de archivo, `encoding="utf-8"` explícito, `datetime.now(UTC)` para fechas.
* Tests con `unittest` (stdlib) ejecutables mediante `uv run python -m unittest discover -s tests -v`.
* Ninguna lección debe dejar archivos basura al ejecutarse (usar `tempfile.TemporaryDirectory()` para demos de escritura).

### JavaScript / TypeScript / Frameworks (próximas oleadas)
* Preferir ESM (`"type": "module"`), Node.js LTS, `node:test` o Vitest para tests, y Vite/Next.js modernos (evitar Webpack legado o Create React App).

### Docker / AWS (próximas oleadas)
* Incluir `Dockerfile` multi-stage y `compose.yaml` verificables.
* Para AWS: usar exclusivamente ejemplos parametrizados y variables de ejemplo (`.env.example`), jamás Account IDs reales ni claves.

---

## 4. Checklist obligatorio para agregar un curso nuevo

1. Crear la carpeta `<track>/<NN>-<curso>/` tomando como referencia `_templates/course-template/`.
2. Consultar la documentación oficial vigente del tema antes de escribir o modernizar el código.
3. Escribir lecciones ejecutables + proyectos con lógica separada de I/O + tests unitarios.
4. Escribir el `README.md` propio del curso con índice y comandos exactos.
5. Ejecutar **todas** las lecciones y **todos** los tests del curso y confirmar que pasan sin errores.
6. Actualizar la tabla de **Mapa de Tracks y Progreso** en el `README.md` raíz (sin alterar las filas de cursos ya completados).
7. Verificar con `git status` y búsqueda de secretos que no se incluye ningún archivo sensible ni temporal antes de hacer commit.
