# 03 — Arquitectura CSS, Animaciones Accesibles y Sass Moderno

Consolida `animacionesCSS`, `transformacionesTransicionesCSS` y `sassDesdeCero`, explicando cuándo usar CSS nativo (`@layer`, nesting, variables, Anchor Positioning) vs Sass moderno (`@use` / `@forward`).

## Lecciones

1. [`lessons/01_cascade_layers_y_nesting.css`](./lessons/01_cascade_layers_y_nesting.css) — Cascade Layers (`@layer`), Native CSS Nesting (`&`) y CSS Anchor Positioning.
2. [`lessons/02_animaciones_accesibles.css`](./lessons/02_animaciones_accesibles.css) — Animaciones GPU-friendly (`transform`, `opacity`) y respeto obligatorio a `@media (prefers-reduced-motion: reduce)`.
3. [`lessons/03_sass_moderno_vs_css_nativo.scss`](./lessons/03_sass_moderno_vs_css_nativo.scss) — Sistema de módulos moderno de Sass (`@use`, `@forward`, `map.get`) evitando `@import` deprecado.

## Verificación

```bash
node --test tests/03-css-architecture.test.js
```

## Referencias oficiales

* [MDN CSS Nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting)
* [MDN `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
* [MDN CSS Anchor Positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning)
* [Sass `@use` Rule (Dart Sass)](https://sass-lang.com/documentation/at-rules/use/)
