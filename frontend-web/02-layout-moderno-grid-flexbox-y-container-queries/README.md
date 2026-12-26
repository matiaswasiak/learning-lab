# 02 — Layout Moderno: Flexbox, CSS Grid, Subgrid y Container Queries

Consolida `curso-css-grid-basico`, `gridYFlexbox`, `css-flexbox-grid` y `responsive-web-design`. Reemplaza los patrones responsivos clásicos por viewport (`mostlyFluid`, `columnDrop`, `layoutShifter`) mediante **CSS Grid intrínseco**, **`subgrid`**, **Container Queries (`@container`)** y **`:has()`**.

## Lecciones

* [`lessons/01_flexbox_y_grid_moderno.html`](./lessons/01_flexbox_y_grid_moderno.html) + [`lessons/01_flexbox_y_grid_moderno.css`](./lessons/01_flexbox_y_grid_moderno.css) — Grilla autoajustable sin media queries (`repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`), tarjetas con `container-type: inline-size`, `@container` y alineación interna con `subgrid`.

## Verificación

```bash
node --test tests/02-layout.test.js
```

## Referencias oficiales

* [MDN CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
* [MDN Subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid)
* [MDN Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
