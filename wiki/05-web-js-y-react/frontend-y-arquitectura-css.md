# Frontend Developer y Arquitectura CSS

Referencia consolidada sobre cómo renderiza el navegador (**Critical Rendering Path**), semántica HTML5, especificidad, Box Model y evolución de las arquitecturas CSS modernas.

*Documentación oficial:* [MDN Critical Rendering Path](https://developer.mozilla.org/en-US/docs/Web/Performance/Critical_rendering_path) · [MDN CSS Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity)

---

## 1. Critical Rendering Path (del byte a los píxeles en GPU)

```mermaid
flowchart LR
    H["HTML Bytes"] --> HP["Chars -> Tokens -> Nodes"] --> DOM["DOM Tree"]
    C["CSS Bytes"] --> CP["Chars -> Tokens -> Nodes"] --> CSSOM["CSSOM Tree"]
    DOM --> RT["Render Tree\n(solo nodos visibles)"]
    CSSOM --> RT
    RT --> L["Layout / Reflow\n(geometría)"] --> P["Paint\n(píxeles)"] --> G["Composite\n(capas en GPU)"]
```

* Los elementos no visuales (`<head>`, `<meta>`, `<script>`) y cualquier nodo con `display: none` **no entran al Render Tree** (en cambio `visibility: hidden` sí ocupa espacio en Layout).
* Animar `transform` y `opacity` actúa directo en **Composite (GPU)** evitando *Reflow* y *Repaint* costosos.

---

## 2. Semántica HTML5 y Accesibilidad base

* Usar landmarks reales (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) y jerarquía ordenada `<h1>`–`<h6>` beneficia tanto a lectores de pantalla como al SEO.
* **Regla crítica de foco:** nunca eliminar el foco con `outline: none` sin proveer un reemplazo claro con `:focus-visible`. `outline` se dibuja fuera del Box Model (no desplaza el layout).

---

## 3. Box Model, Especificidad, `display` y `position`

### Box Model y `box-sizing`
* En el modelo por defecto (`content-box`), un `div` de `20px × 20px` con `padding: 20px` mide **`60px × 60px`** (el padding se suma a ambos lados: `20 + 20 + 20`).
* Con `box-sizing: border-box;` (estándar en todo reset moderno), `width` y `height` **incluyen** `padding` y `border`.

### Cálculo de Especificidad `(A, B, C)`
| Peso | Selector | Ejemplo |
|---|---|---|
| **Inline** | Atributo `style="..."` | `style="color: red"` |
| **(1, 0, 0)** | IDs | `#header` |
| **(0, 1, 0)** | Clases, atributos y pseudo-clases | `.card`, `[type="email"]`, `:hover`, `:nth-child(2n)` |
| **(0, 0, 1)** | Elementos y pseudo-elementos | `article`, `::before`, `::after` |
| **(0, 0, 0)** | Selector universal y `:where()` | `*`, `:where(.card p)` |

> **CSS Moderno:** **`@layer`** controla la precedencia por capas explícitas sin escalar especificidad ni recurrir a `!important`.

### `display` y `position` clave
* **`display`:** `block`, `inline`, `inline-block`, `none`, `flex` (unidimensional), `grid` (bidimensional).
* **`position`:** `static` (flujo normal), `relative` (desplazado respecto a sí mismo; crea contexto de posicionamiento), `absolute` (respecto al ancestro posicionado más cercano), `fixed` (respecto al viewport), `sticky` (híbrido entre `relative` y `fixed` al hacer scroll).

---

## 4. Arquitecturas CSS (Clásicas → Estándares Actuales)

* **OOCSS:** separar estructura reutilizable de apariencia visual.
* **BEM (*Block__Element--Modifier*):** convención de nombres predecible con doble guion bajo y doble guion (ej. `.card__button--primary`).
* **SMACSS:** divide los estilos en *Base, Layout, Modules, State y Theme*.
* **ITCSS (Triángulo Invertido):** ordena de menor a mayor especificidad: *Settings → Tools → Generic → Elements → Objects → Components → Utilities*.
* **Ecosistema actual (2026):** **Cascade Layers (`@layer`)**, **CSS Custom Properties**, **Container Queries (`@container`)**, **CSS Modules** y **Utility-first (Tailwind CSS)** resuelven la encapsulación y escalabilidad con menor fricción.

> **Ejemplos interactivos y tests en `learning-lab`:** [`frontend-web/`](../../frontend-web/README.md)
