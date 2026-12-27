# Ruby 3.3 / 3.4 — Programación Orientada a Objetos y Idioms

Referencia consolidada de **Ruby POO** actualizada a **Ruby 3.3 / 3.4** (`# frozen_string_literal: true`, `Data.define`, pattern matching, `prepend`, `it` y advertencias de seguridad).

*Documentación oficial:* [Ruby Official Documentation (`docs.ruby-lang.org`)](https://docs.ruby-lang.org/)

---

## 1. Filosofía y Modelo de Objetos

* **Principio de la menor sorpresa:** sintaxis expresiva orientada a productividad humana.
* **Todo valor es un objeto:** números, strings, rangos inclusivos `('a'..'d')` y exclusivos `('a'...'d')`, símbolos (`:clave`) e incluso `nil` y clases.
* **Truthiness:** únicamente `nil` y `false` son falsos (`0` y `""` son verdaderos).
* **Strings vs Símbolos:** los símbolos son identificadores inmutables únicos por nombre (`:ok.object_id == :ok.object_id`). En Ruby moderno se recomienda `# frozen_string_literal: true` al inicio del archivo (en Ruby 3.4 existen *chilled strings* rumbo a inmutabilidad por defecto).

---

## 2. Clases, Visibilidad y Mixins

| Alcance / Visibilidad | Sintaxis | Regla real en Ruby moderno |
|---|---|---|
| Variable local / instancia / clase / global | `x` / `@x` / `@@x` / `$x` | Evitar `@@x` y `$x`; `attr_accessor :x` opera sobre `@x` (instancia) |
| `public` | Por defecto | Invocable desde cualquier receptor |
| `protected` | `protected def ...` | Invocable sobre `self` u **otra instancia** de la misma jerarquía (ej. comparar `other.hours`) |
| `private` | `private def ...` | Solo invocable dentro de la clase o subclases (desde Ruby 2.7 se admite `self.metodo_privado`) |

### Mixins (alternativa a herencia múltiple)
* `include Modulo`: agrega los métodos del módulo como **métodos de instancia** (detrás de la clase en la cadena de ancestros).
* `prepend Modulo`: igual que `include`, pero **delante** de la clase (ideal para decorar/interceptar métodos con `super`).
* `extend Modulo`: agrega los métodos como **métodos de clase** (o singleton de un objeto).

```ruby
# frozen_string_literal: true

module Auditable
  def label = "[AUDIT] #{super}"
end

class Meditator
  prepend Auditable
  attr_reader :name

  def initialize(name:, hours:)
    @name = name
    @hours = hours
  end

  def label = name
  def more_experienced?(other) = hours > other.hours

  protected

  attr_reader :hours
end
```

---

## 3. Bloques, `Proc` y `Lambda`

| Característica | Bloque (`{ ... }` / `do..end`) | `Proc.new { ... }` | `lambda` / `->(...) { ... }` |
|---|---|---|---|
| ¿Es un objeto? | No (se captura con `&block`) | Sí (`Proc`) | Sí (`Proc` con `lambda? == true`) |
| Valida número de argumentos | No | No (rellena con `nil` o descarta) | **Sí** (`ArgumentError`) |
| Efecto de `return` | Sale del método contenedor | Sale del método contenedor | **Solo sale de la lambda** |

---

## 4. Novedades de Ruby 3.3 / 3.4 y Seguridad

* **Value Objects inmutables (`Data.define`, Ruby 3.2+):**
  ```ruby
  Point = Data.define(:x, :y)
  p = Point.new(x: 3, y: 4)
  ```
* **Pattern Matching (`case ... in`):** desestructura arrays y hashes de forma declarativa.
* **Parámetro implícito `it` (Ruby 3.4):** `[1, 2, 3].map { it * 2 }` (más legible que `_1`).
* **Hashes modernos:** `{ leche: 1, pan: 2 }` y *value omission* `{ name:, age: }`.
* **Concurrencia y velocidad:** CRuby usa hilos nativos del SO (con GVL), `Fiber` scheduler para I/O concurrente, `Ractor` para paralelismo real y **YJIT** para aceleración JIT en producción.
* **Advertencia crítica sobre `Marshal`:** `Marshal.dump` / `Marshal.load` es solo para datos internos de confianza; **nunca usar `Marshal.load` sobre entrada externa** (riesgo de ejecución remota de código / RCE). Para intercambio de datos usar `JSON` o `YAML.safe_load`.
