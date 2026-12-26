# 01 — HTML5 Semántico, Accesibilidad (a11y) y Medios Responsivos

Consolida las clases de semántica, accesibilidad (`label`, `alt`, landmarks) e imágenes responsivas de `curso-definitivo-html-css`, incorporando la **Popover API** nativa y buenas prácticas contra CLS (Cumulative Layout Shift).

## Lecciones

1. [`lessons/01_semantica_y_accesibilidad.html`](./lessons/01_semantica_y_accesibilidad.html) — Landmarks (`header`, `nav`, `main`, `article`, `footer`), skip-link, formulario accesible con `<label>`, `aria-describedby` y Popover API nativa (`popovertarget`).
2. [`lessons/02_imagenes_y_media_responsiva.html`](./lessons/02_imagenes_y_media_responsiva.html) — `<picture>`, `srcset`/`sizes`, `loading="lazy"`, `decoding="async"` y `width`/`height` + `aspect-ratio` para evitar saltos de layout.

## Verificación

```bash
node --test tests/01-html-a11y.test.js
```

## Referencias oficiales

* [MDN Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
* [MDN Responsive Images](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images)
* [MDN Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
