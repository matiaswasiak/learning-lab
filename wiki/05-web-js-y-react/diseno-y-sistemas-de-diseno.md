# Diseño para Programadores y Sistemas de Diseño

Guía práctica de fundamentos visuales, **Atomic Design**, **Design Tokens**, flujo UX, accesibilidad visual y colaboración entre Diseño e Ingeniería.

*Referencias oficiales:* [W3C WCAG 2.2 (POUR)](https://www.w3.org/TR/WCAG22/) · [Brad Frost — Atomic Design](https://atomicdesign.bradfrost.com/)

---

## 1. Anatomía de un Sistema de Diseño y Atomic Design

Un **Design System** no es solo una librería de componentes en Figma: reúne **principios**, **foundations / tokens**, **componentes documentados** (nombre, propósito, *behavior* y estados) y un **flujo de trabajo vivo** (`Diseño → Documentación → Código/Deploy → Testing → Iteración`).

```mermaid
flowchart LR
    T["Design Tokens\nColor, Tipografía, Espaciado, Radio"] --> A["Átomos\nButton, Input, Label, Icon"]
    A --> M["Moléculas\nSearchBar, FormField"]
    M --> O["Organismos\nNavbar, ProductCard, Modal"]
    O --> TP["Templates\nEsqueletos de layout"]
    TP --> P["Páginas\nInstancias con datos reales"]
```

### Design Tokens (evolución de *Foundations* + *Themes*)
1. **Tokens primitivos:** valores crudos (`--blue-600: #2563eb`).
2. **Tokens semánticos:** intención de uso (`--color-action-primary: var(--blue-600)`), permiten soportar modo claro/oscuro (*themes*) sin tocar componentes.
3. **Tokens de componente:** ajustes finos por pieza (`--button-padding-inline`).

---

## 2. Fundamentos Visuales para Ingeniería

* **Composición:** balance (simétrico/asimétrico), contraste, alineación, proximidad (elementos relacionados van juntos), repetición y espacio negativo (*whitespace* para respirar).
* **Color:** clasificar la paleta por función (**marca**, **CTA/acción**, **semánticos** éxito/error/aviso, **neutros/grises** y **superficies**) y validar contraste WCAG AA (≥ 4.5:1 en texto normal).
* **Tipografía:**
  * **Serif:** clásica, editorial, ideal para lectura larga formal.
  * **Sans-Serif:** limpia y legible en pantallas de interfaces digitales.
  * **Monospace:** código, métricas tabulares y datos técnicos.
  * Definir una escala clara (`H1–H6`, `body`, `small`) y limitar a 1–2 familias tipográficas.
* **Responsive & Medios:** diseñar *Mobile-First* con **Mejora Progresiva** (`Contenido → HTML semántico → CSS → JS`), preferir formatos modernos (**WebP / AVIF / SVG**), `loading="lazy"` y respetar `prefers-reduced-motion` en microinteracciones.

---

## 3. Accesibilidad Visual (POUR) y Gobernanza Dev–Design

### Principios WCAG (POUR) + 8 reglas prácticas
Todo sistema debe ser **Perceptible, Operable, Entendible y Robusto**:
1. Jerarquía clara de encabezados (`h1`→`h6`).
2. Tamaño de texto legible y buena altura de línea.
3. Contraste suficiente entre texto y fondo.
4. **No transmitir información solo mediante color** (acompañar con ícono o texto).
5. Mantener estados `:focus-visible` y `:active` bien visibles.
6. Etiquetas (`<label>`) descriptivas en todos los campos.
7. Textos alternativos (`alt`) en imágenes y subtítulos/transcripciones en media.
8. Animaciones sutiles que no bloqueen ni mareen al usuario.

### Modelos de equipo para mantener un Design System
* **Solitario:** una persona mantiene el sistema (rápido al inicio, cuello de botella al escalar).
* **Centralizado:** un equipo dedicado diseña y mantiene los componentes para toda la organización.
* **Confederado:** representantes de varios squads contribuyen juntos bajo estándares compartidos.
