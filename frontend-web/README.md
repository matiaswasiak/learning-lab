# Track Frontend Web Moderno (HTML5 + CSS Baseline 2025/2026)

Consolidación y modernización de 11 repositorios de maquetación y CSS (`curso-definitivo-html-css`, `curso-creacion-web`, `responsive-web-design`, `curso-practico-frontend-developer`, `curso-frontend-developer-practico`, `curso-css-grid-basico`, `gridYFlexbox`, `css-flexbox-grid`, `animacionesCSS`, `transformacionesTransicionesCSS`, `sassDesdeCero`) en **3 módulos enfocados en estándares web actuales**.

## Cursos del track

| # | Módulo | Temas clave | Tests |
|---|---|---|---|
| 01 | [`01-html5-semantico-y-accesibilidad`](./01-html5-semantico-y-accesibilidad/README.md) | HTML5 semántico, WCAG 2.2, landmarks, formularios accesibles, `<picture>`/`srcset`, `<dialog>` y Popover API nativa | `node --test` |
| 02 | [`02-layout-moderno-grid-flexbox-y-container-queries`](./02-layout-moderno-grid-flexbox-y-container-queries/README.md) | Flexbox, CSS Grid, `subgrid`, Container Queries (`@container`), `:has()`, tipografía fluida con `clamp()` | `node --test` |
| 03 | [`03-arquitectura-css-animaciones-y-preprocesadores`](./03-arquitectura-css-animaciones-y-preprocesadores/README.md) | `@layer` (Cascade Layers), Native CSS Nesting (`&`), Custom Properties, animaciones GPU-friendly con `prefers-reduced-motion`, Sass moderno (`@use`/`@forward`) | `node --test` |

## Comandos del track

```bash
cd frontend-web
node --test "*/tests/*.test.js"
```

## Referencias oficiales

* [MDN HTML Elements Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
* [MDN CSS Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
* [MDN CSS Cascade Layers (`@layer`)](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)
* [MDN Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
