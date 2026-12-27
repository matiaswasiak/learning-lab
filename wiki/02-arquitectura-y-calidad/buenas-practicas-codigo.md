# Buenas Prácticas para Escritura de Código

Guía práctica de calidad interna, principios **SOLID**, patrones de diseño base y **Testing / TDD**.

---

## 1. Pilares de la calidad interna del código

El código se escribe una vez y se lee decenas de veces (por vos mismo en 6 meses y por tu equipo):

* **Legibilidad:** indentación consistente, bloques claros con llaves y un estándar de formato automatizado con linters/formatters (ESLint, Ruff, Prettier).
* **Mantenibilidad:** cuánto esfuerzo cuesta incorporar un nuevo requerimiento sin romper lo existente.
* **Testeabilidad:** qué tan fácil resulta aislar y verificar el comportamiento con pruebas automatizadas.

### Hábitos clave del día a día
1. **Identificadores con intención:** si cambia lo que hace una función o variable, actualizá su nombre.
2. **Modularización real:** funciones pequeñas con entradas y salidas explícitas. Evitar *copy-paste* (duplica bugs).
3. **Cero hardcoding:** externalizar configuraciones, tasas (ej. impuestos/IVA), URLs y límites a archivos de configuración o variables de entorno (`.env.example`).
4. **Minimizar efectos colaterales:** evitar mutar estado global oculto; preferir funciones puras siempre que sea posible.
5. **Documentar decisiones (el *porqué*):** READMEs, comentarios breves en lógica compleja y diagramas cuando aporten claridad.

---

## 2. Principios SOLID

| Principio | Regla esencial | Beneficio práctico |
|---|---|---|
| **S — Single Responsibility (SRP)** | Cada clase o módulo debe tener una única razón de cambio | Alta cohesión; evita clases "hombre orquesta" |
| **O — Open/Closed (OCP)** | Abierto a extensión, cerrado a modificación | Agregar variantes nuevas sin reescribir lógica probada |
| **L — Liskov Substitution (LSP)** | Cualquier subtipo debe poder sustituir a su tipo padre sin romper contratos | Herencia predecible y sin sorpresas en runtime |
| **I — Interface Segregation (ISP)** | Preferir varias interfaces pequeñas y específicas antes que una gigante | Ninguna clase se ve obligada a implementar métodos que no usa |
| **D — Dependency Inversion (DIP)** | Los módulos de alto nivel y los de bajo nivel deben depender de **abstracciones** | Permite inyectar dependencias y sustituir infraestructura en tests |

---

## 3. Patrones de Diseño base

* **Factory (Creacional):** encapsula la construcción de objetos cuando instanciarlos requiere validaciones, múltiples parámetros o selección dinámica de subtipos.
* **Command (Comportamiento):** encapsula una operación como objeto independiente del invocador; ideal cuando una misma acción debe dispararse desde distintos puntos de entrada (ej. API HTTP, CLI, colas).

---

## 4. Testing Automatizado y TDD

* **Unit Testing:** verifica cada unidad de lógica aislada de I/O externo (rápido, determinista, habilita refactorizar con confianza).
* **Integration Testing:** verifica que los componentes funcionen correctamente al colaborar juntos (HTTP, base de datos, contratos).

### Ciclo TDD (*Test-Driven Development*)

```mermaid
flowchart LR
    R["1. Red\nEscribir test que falla\n(define el contrato)"] --> G["2. Green\nEscribir el código mínimo\npara pasar el test"]
    G --> Ref["3. Refactor\nMejorar diseño y claridad\nmanteniendo tests en verde"]
    Ref --> R
```
