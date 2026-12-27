# Análisis de Negocios en RPA (*Robotic Process Automation*)

Guía metodológica para identificar, evaluar, mapear y documentar procesos candidatos a automatización antes de escribir bots o workflows.

---

## 1. Qué es (y qué no es) RPA

* **Qué es:** software (bots) que ejecuta tareas digitales repetitivas y basadas en reglas interactuando con aplicaciones existentes sin alterar su código fuente ni vulnerar controles de seguridad.
* **Qué NO es:** no sustituye juicio humano complejo, no es un ERP/BPM y no busca únicamente recortar costos (también mejora exactitud, trazabilidad, velocidad y operación 24/7).

### Cambio de paradigma operativo
* **Estado actual (manual):** Personas → siguen Procesos → apoyadas por Tecnología.
* **Estado futuro (automatizado):** Tecnología → ejecuta Procesos → supervisada y soportada por Personas.

### Evolución de la automatización
```mermaid
flowchart LR
    E1["1. BPM / Scripts\nMacros y flujos controlados"] --> E2["2. RPA Clásico\nReglas estáticas y datos estructurados"]
    E2 --> E3["3. RPA Cognitivo\nOCR + NLP + IA (ej. n8n + LLMs)"]
    E3 --> E4["4. Gestión Basada en ML\nProcesos con criterio y análisis"]
    E4 --> E5["5. Organización Inteligente\nOperaciones adaptativas guiadas por IA"]
```

---

## 2. Cómo evaluar y priorizar procesos candidatos

Un buen candidato a RPA cumple: **reglas explícitas**, **volumen medio/alto**, **entradas digitales estructuradas** (Excel, CSV, formularios, APIs, DBs — evitar PDFs escaneados o VDI basados en imagen si es posible) y **excepciones acotadas**.

### Métricas clave
* **AHT (*Average Handling Time*):** tiempo promedio que toma completar una transacción.
* **FTE (*Full-Time Equivalent*):** `1 FTE` equivale a un trabajador a tiempo completo durante su jornada estándar; permite estimar las horas liberadas por la automatización.

### Matriz de priorización: Beneficios vs Complejidad

| Complejidad \ Beneficio | Beneficio Bajo | Beneficio Medio / Alto |
|---|---|---|
| **Complejidad Alta** | **Mejoras a largo plazo:** monitorear hasta que el proceso se simplifique | **Mejoras imprescindibles:** rediseñar/simplificar el proceso para acercarlo a Quick Win |
| **Complejidad Baja / Media** | **Bajos beneficios:** baja prioridad, retorno poco claro | **Triunfo rápido (*Quick Win*):** candidato óptimo para arrancar |

### Estimación orientativa de complejidad
* **Baja (1–2 semanas):** pocas pantallas, entradas estándar y reglas simples.
* **Media (3–4 semanas):** transferencia de datos entre múltiples sistemas con algunas bifurcaciones.
* **Alta (4–6+ semanas):** alta cantidad de excepciones, integraciones complejas o scripts a medida.

---

## 3. Roles, Gobierno (COE) y Gestión de Riesgos

```mermaid
flowchart LR
    BA["Analista de Negocios /\nDueño del Proceso"] -- "Traduce necesidad\nen requisitos claros" --> Tech["Arquitecto y\nEquipo de Desarrollo"]
    Tech -- "Diseña, construye y\nconfirma la solución" --> BA
```

* **Gerente:** gestiona y monitorea la fuerza de trabajo digital.
* **Arquitecto de Soluciones:** selecciona herramientas y asegura cumplimiento técnico/seguridad.
* **Desarrollador:** construye y prueba los robots/flujos.
* **Analista de Negocios (BA):** puente entre negocio y tecnología; mapea procesos y redacta el PDD.
* **COE (*Centro de Excelencia*):** define gobierno, estándares, usuarios dedicados para los bots (trazabilidad/auditoría) y protocolos de mantenimiento ante cambios de interfaz.

### Pilares de riesgo a gestionar
* **Antes de implementar:** resistencia cultural (*mitigar con casos de éxito tempranos*), falta de dueño claro (*COE*), mala selección de herramienta o proceso no apto (*prueba de concepto previa*).
* **Durante y después:** recuperación ante desastres, cambios de UI no avisados (*protocolo de cambios*), seguridad/credenciales y auditoría (*identidad propia para cada bot*).

---

## 4. Ciclo de vida, Mapeo As-Is / To-Be y PDD

```mermaid
flowchart LR
    F1["1. Preparar\nInventario y oportunidad"] --> F2["2. Diseñar\nAs-Is / To-Be y PDD"]
    F2 --> F3["3. Construir\nDesarrollo del flujo"]
    F3 --> F4["4. Probar\nQA y UAT"]
    F4 --> F5["5. Estabilizar\nGo-Live por lotes + Postmortem"]
    F5 --> F6["6. Mejora Continua\nMétricas y mantenimiento"]
```

* **Mapa As-Is:** fotografía exacta de cómo se ejecuta hoy el proceso (construido con los usuarios clave que lo operan a diario), detallando *happy path*, excepciones, entradas y salidas.
* **Mapa To-Be:** versión optimizada para automatizar (eliminando pasos redundantes y definiendo qué ejecuta el bot y qué mantiene el humano), consensuada y aprobada por el dueño del proceso.
* **PDD (*Process Design Document*):** documento formal que cierra la fase de diseño y actúa como contrato de alcance entre negocio y desarrollo. Su ciclo es: **Creación → Aceptación (firma del dueño del proceso y dev) → Mantenimiento**.
