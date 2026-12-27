# Fundamentos de Arquitectura de Software

Síntesis estructurada de arquitectura de sistemas, stakeholders, gestión de riesgos y trade-offs entre estilos arquitectónicos.

*Referencias complementarias:* [Martin Fowler — Software Architecture Guide](https://martinfowler.com/architecture/) · [Fred Brooks — *No Silver Bullet*](https://en.wikipedia.org/wiki/No_Silver_Bullet)

---

## 1. Ciclo de vida del desarrollo de software

```mermaid
flowchart LR
    N["Necesidad\n(Disparador de negocio)"] --> R["Requerimientos\n(Funcionales y No Funcionales)"]
    R --> D["Diseño\n(Arquitectura y modelado)"]
    D --> Dev["Desarrollo\n(Código y tests)"]
    Dev --> Dep["Despliegue\n(Infraestructura / Ops)"]
    Dep --> M["Mantenimiento\n(Evaluación y evolución)"]
    M --> N
```

### Problemas esenciales vs accidentales (*No Silver Bullet*)
* **Esenciales (inherentes al dominio):**
  * **Complejidad:** el problema en sí es complejo → *mitigación:* comprar o reutilizar software probado (OSS).
  * **Conformidad:** el software debe adaptarse a reglas humanas, leyes e impuestos → *mitigación:* prototipado rápido y feedback corto.
  * **Tolerancia al cambio:** el negocio cambia continuamente → *mitigación:* desarrollo evolutivo e incremental.
  * **Invisibilidad:** el software no tiene forma física tangible → *mitigación:* grandes diseñadores y abstracciones claras.
* **Accidentales (tecnológicos):** lenguajes, frameworks, multiprocesamiento y tooling.

---

## 2. Roles: Metodología Tradicional vs Metodología Ágil

| Rol tradicional | Equivalente Ágil | Responsabilidad principal |
|---|---|---|
| **Experto del dominio** | **Stakeholders (Partes interesadas)** | Aportan el conocimiento real de las necesidades del negocio |
| **Analista funcional** | **Product Owner (Dueño del producto)** | Define prioridades e historias de usuario |
| **Administrador de sistemas** | **DevOps / SRE** | Infraestructura, despliegues, observabilidad y confiabilidad |
| **Equipo por silos** (devs, QA, arquitecto) | **Equipo multifuncional autoorganizado** | Construye, prueba y hace emerger la arquitectura en conjunto |
| **Gestor de proyecto** | **Facilitador (Scrum Master)** | Destraba impedimentos y sostiene el ritmo iterativo |

### Cuándo se toman decisiones arquitectónicas

```mermaid
flowchart TD
    subgraph Tradicional["Enfoque Tradicional (Cascada)"]
        T1["Planteamiento"] --> T2["Análisis"] --> T3["Diseño (Arquitectura fija)"] --> T4["Programación"] --> T5["Pruebas"] --> T6["Puesta en marcha"]
    end
    subgraph Agile["Enfoque Ágil (Iterativo)"]
        A1["Planteamiento"] --> A2["Requerimientos priorizados"] --> A3["Iteración / Sprint\n(Decisiones + Código + Feedback)"] --> A4["Despliegue continuo"]
        A3 --> A2
    end
```

---

## 3. Ley de Conway y Objetivos del Arquitecto

> **Ley de Conway:** *"Cualquier organización que diseñe un sistema producirá un diseño cuya estructura es una copia de la estructura de comunicación de dicha organización."*

El arquitecto actúa como puente conectando a cada stakeholder con atributos de calidad concretos:

| Stakeholder | Qué espera del sistema | Estrategia del arquitecto |
|---|---|---|
| **Cliente** | Entrega a tiempo y dentro del presupuesto | Identificar y priorizar riesgos críticos desde el inicio |
| **Manager** | Equipos autónomos y comunicación clara | Modularización y límites claros entre dominios |
| **Desarrolladores** | Código fácil de implementar y mantener | Alta cohesión, bajo acoplamiento y modificabilidad |
| **Usuario final** | Confiabilidad y disponibilidad continua | Tolerancia a fallos, observabilidad y escalabilidad |
| **QA / Testing** | Fácil de verificar y automatizar | Componentes desacoplados y contratos testeables |

---

## 4. Espacio del Problema vs Espacio de Solución

Separar **qué** se resuelve de **cómo** se construye evita la sobre-ingeniería:

| Espacio del Problema (**¿Qué?**) | Espacio de Solución (**¿Cómo?**) |
|---|---|
| **Idea:** necesidad real a resolver (y qué queda fuera de alcance) | **Diseño:** arquitectura, UI/UX y modelado de datos |
| **Criterios de éxito:** cómo medimos si el problema quedó resuelto | **Desarrollo y Evaluación:** implementación y pruebas automatizadas |
| **Historias de usuario:** valor concreto que recibe el usuario | **Criterios de aceptación y Deploy:** puesta en producción y feedback loop |

### Tipos de requerimientos y gestión de riesgos
* **Funcionales:** qué hace el sistema (casos de uso / historias de usuario). Su riesgo se mide por **complejidad**.
* **No funcionales (atributos de calidad):** seguridad, rendimiento, disponibilidad, usabilidad, modificabilidad. Su riesgo se mide por **incertidumbre**.
* **Restricciones:** legales, técnicas (integraciones existentes) y de ciclo de vida/presupuesto.

```mermaid
flowchart LR
    S1["1. Establecer Marco General"] --> S2["2. Identificar Riesgos"]
    S2 --> S3["3. Analizar Riesgos"]
    S3 --> S4["4. Evaluar y Priorizar"]
    S4 --> S5["5. Tratar Riesgos Críticos"]
    S5 -.-> Mon["Monitorear y Revisar\n(continuo)"]
    Mon -.-> S1
```

---

## 5. Estilos Arquitectónicos y Trade-offs

No existe un estilo perfecto (*no silver bullet*): cada patrón aporta beneficios a cambio de costos concretos.

* **Llamado y retorno:** programa/subrutinas, orientado a objetos, arquitectura multinivel (cliente-servidor).
* **Flujo de datos:** lote secuencial (*batch*), tubos y filtros (*pipes & filters* / streaming).
* **Centrados en datos:** repositorio/base de datos compartida, pizarrón (*blackboard*), sistemas expertos.
* **Componentes independientes:** invocación implícita orientada a eventos (**Pub/Sub**, Event Bus) e invocación explícita (**SOA / Microservicios**).

### Monolito vs Arquitectura Distribuida

| Dimensión | Monolito bien modularizado | Sistema Distribuido / Microservicios |
|---|---|---|
| **Eficiencia** | Alta (llamadas en memoria, sin latencia de red interna) | Menor (serialización, red, retries, consistencia eventual) |
| **Curva de aprendizaje** | Más baja: todo vive en un mismo artefacto | Mayor: múltiples servicios, contratos y observabilidad distribuida |
| **Testing E2E** | Sencillo de levantar y probar completo | Requiere orquestar servicios, colas y contratos |
| **Despliegue y evolución** | Un solo artefacto, sin coexistencia de versiones | Despliegue y escalado independiente por componente |
| **Disponibilidad** | Escalar implica replicar toda la aplicación | Se escalan únicamente los servicios con mayor carga |

---

## 6. Caso evolutivo: de Startup a Escala Global

Un sistema bien diseñado **evoluciona su arquitectura según la etapa del negocio**, no por moda:

1. **Fase Startup (MVP):** prioridad en velocidad y validación. Arquitectura **cliente-servidor monolítica** para conectar clientes con profesionales, gestionar pagos y reputación.
2. **Fase Producto en Crecimiento (B2B):** aparecen reportes financieros pesados, roles/permisos (RBAC) y auditoría. Se separa la generación de reportes mediante **procesamiento en lote secuencial** para no degradar la operación transaccional.
3. **Fase Escala Global:** internacionalización (i18n), husos horarios, alta disponibilidad multi-región y reportes en tiempo real. Evoluciona hacia **servidores regionales + bus de eventos** para desacoplar analítica en tiempo real del core transaccional.
