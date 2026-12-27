# Automatización de Workflows con n8n e Inteligencia Artificial

Guía operativa para modelar, construir, depurar y publicar workflows automatizados en **n8n** integrando modelos de IA (clasificación de intención, análisis de sentimiento y generación contextual).

*Documentación oficial:* [n8n Docs](https://docs.n8n.io/) · [n8n Workflow Templates](https://n8n.io/workflows/)

---

## 1. Principios de diseño antes de tocar n8n

1. **Diagramar antes de construir:** usar óvalos (inicio/fin), rectángulos (acciones), rombos (decisiones) y paralelogramos (entradas/salidas) evita rehacer nodos y alinea expectativas con negocio/clientes.
2. **Separar flujo determinista vs IA:**
   * Los nodos clásicos (Webhook, Set, Filter, Switch, Sheets, Slack, Gmail) ejecutan reglas exactas y repetibles.
   * Los nodos de **IA** aportan comprensión de lenguaje natural: detectar intención (`demo`, `info`, `soporte`, `compra`), analizar sentimiento y redactar respuestas contextualizadas.
3. **Nombrar cada nodo por su intención operativa** (atajo rápido: tecla `Space`): ej. `Trigger Formulario`, `Normalizar Datos`, `Excluir Internos`, `Clasificar Mensaje`.

---

## 2. Arquitectura completa del Workflow (Leads, Compra y Soporte con IA)

```mermaid
flowchart LR
    T["Trigger Formulario\n(Webhook / Form)"] --> Norm["Normalizar Datos\n(Set / Edit Fields)"]
    Norm --> Filt["Filtrar Dominios\n(Filter)"]
    Filt --> AI["Clasificar Mensaje\n(AI Agent + LLM)"]
    AI --> Sw{"Ruta por Intención\n(Switch)"}

    Sw -- "demo" --> SlDemo["Notificar Lead\n(Slack Canal Ventas)"]
    Sw -- "info" --> GmInfo["Enviar Info\n(Gmail)"]

    Sw -- "soporte" --> Sent{"Analizar Sentimiento\n(AI)"}
    Sent -- "Positivo / Neutro" --> Gen["Generar Respuesta IA\n(LLM + Plantilla HTML)"]
    Gen --> GmSup["Confirmar al Cliente\n(Gmail)"]
    GmSup --> Sh["Registrar Incidencia\n(Google Sheets)"]
    Sent -- "Negativo / Urgente" --> SlAlert["Alerta Soporte Humano\n(Slack)"]

    Sw -- "compra" --> SlBuy["Notificar Compra\n(Slack Canal Sellers)"]
    Sw -- "compra" --> GmWel["Email Bienvenida\n(Gmail)"]
    GmWel --> Wait["Esperar Intervalo\n(Nodo Wait)"]
    Wait --> SlDm["Recordatorio Seguimiento\n(Slack DM al Vendedor)"]
```

---

## 3. Patrones clave de implementación en n8n

### A. Clasificación por intención y `Switch`
* Definir en el **System Message** del AI Agent una lista cerrada de categorías exactas (`demo`, `info`, `soporte`, `compra`) y formato de salida predecible.
* En el nodo **Switch**, mapear el `output` del agente y renombrar cada salida con el mismo nombre de la categoría para facilitar el mantenimiento.

### B. Respuestas de soporte con IA + plantilla HTML
* Inyectar el mensaje normalizado del usuario en el campo `prompt` del agente y exigir en el `system message` una respuesta concisa y específica (si falta contexto, pedir detalles).
* Para correos con buena presentación, usar una plantilla HTML/CSS compatible con Gmail con un placeholder explícito (ej. `CUERPO_AQUI`) reemplazado dinámicamente por el `output` del agente.
* Registrar cada caso en **Google Sheets** (`Append Row`): nombre, email, fecha (`submittedAt`) y detalle del incidente.

### C. Seguimiento diferido con nodo `Wait`
* Permite pausar una ejecución durante un intervalo (minutos, días o semanas), hasta una fecha exacta o hasta recibir un webhook/formulario, y luego enviar un recordatorio directo (DM en Slack) al responsable comercial.

---

## 4. Depuración y checklist de pase a producción

| Paso | Acción recomendada en n8n |
|---|---|
| **1. Pruebas rápidas** | Usar **Pin / Unpin** para congelar datos de entrada y evitar reenviar formularios en cada iteración |
| **2. Validación de expresiones** | Recorrer nodo por nodo verificando que todas las expresiones resuelvan en **verde** en **todas** las ramas del `Switch` |
| **3. Seguridad y credenciales** | Guardar tokens/OAuth únicamente en el gestor de **Credentials** de n8n (nunca hardcodear claves en nodos HTTP/Code) y autenticar webhooks públicos |
| **4. Organización** | Asignar nombre descriptivo (`Clasificador Inteligente de Leads`) y **tags** por área (`ventas`, `soporte`) |
| **5. Activación** | Cambiar de **Test URL** a **Production URL**, activar el switch del workflow y auditar resultados en la pestaña **Executions** (las ejecuciones de test se distinguen por el ícono de probeta) |
