# React: de los Fundamentos Clásicos a React 19

Guía consolidada de arquitectura de React — desde **Virtual DOM / Fiber**, JSX y estado hasta la migración completa desde patrones clásicos (2019) hacia **React 19** y el ecosistema moderno.

*Documentación oficial:* [React Documentation (`react.dev`)](https://react.dev/) · [React 19 Release Notes](https://react.dev/blog/2024/12/05/react-19)

---

## 1. Modelo Mental: Virtual DOM, Fiber y Reconciliación

```mermaid
flowchart LR
    E["Evento / Cambio de\nState o Props"] --> R["Fase Render (Pura)\nReact Fiber Tree"]
    R --> D["Reconciliación\nDiffing por tipo y key"]
    D --> C["Fase Commit\nPatch mínimo al DOM real"]
    C --> P["Browser Paint"]
    P --> EF["Ejecución de useEffect\n(y cleanup del render anterior)"]
```

* **Componente vs Elemento:** un componente es la función reutilizable; un elemento es el objeto inmutable que describe qué renderizar en un momento dado.
* **Trampa clásica de JSX con `{0}`:** `false`, `null` y `undefined` no renderizan nada, pero **`0` y `NaN` SÍ se renderizan en el DOM**. Por eso usar `{items.length > 0 && <List />}` en lugar de `{items.length && <List />}`.
* **Keys en listas:** deben ser estables y únicas por entidad (ID del dominio), no el índice del array si la lista puede reordenarse o filtrarse.
* **Flujo unidireccional:** los datos bajan por `props`, las acciones suben por callbacks; cuando dos hermanos comparten datos se aplica **Lifting State Up** (o Context/Store externo si atraviesa muchos niveles).

---

## 2. Equivalencia: Ciclo de Vida Clásico → Hooks y React 19

| Concepto en Class Components (legado) | Equivalente moderno (Function Components + Hooks) |
|---|---|
| `this.state` / `this.setState` | `useState` (estado simple) o **`useReducer`** (estado complejo mediante función reductora pura `(state, action) => nextState`) |
| `componentDidMount` | `useEffect(() => { ... }, [])` *(solo para sincronizar con sistemas externos)* |
| `componentDidUpdate` | `useEffect(() => { ... }, [dep])` *(el cleanup corre **antes de cada re-ejecución** y al desmontar)* |
| `componentWillUnmount` | Función `return () => cleanup()` devuelta por `useEffect` |
| `shouldComponentUpdate` | `React.memo` / **React Compiler** (memoización automática en React 19) |
| `componentDidCatch` / `getDerivedStateFromError` | Error Boundary (`react-error-boundary` o clase puntual) |
| Estados manuales `loading` / `error` en forms | **React 19:** `useActionState`, `useFormStatus`, `useOptimistic` y `use(promise)` + `<Suspense>` |

### Reglas de los Hooks (inmutables)
1. Llamar Hooks únicamente en el **nivel superior** del componente o Custom Hook (nunca dentro de `if`, bucles o funciones anidadas — con la excepción específica de la API `use()` de React 19).
2. Los **Custom Hooks** comienzan siempre con `use` (`useFetch`, `useForm`) y reemplazan al antiguo patrón *Container vs Presentational*.
3. **Portales (`createPortal`):** renderizan modales o tooltips fuera de la jerarquía DOM del padre preservando el árbol de eventos y contexto de React.

---

## 3. Tabla de Migración: Apuntes 2019 → Estándar React 19 (2026)

| Legado (apuntes antiguos) | Estándar vigente (2026) |
|---|---|
| `create-react-app` / Webpack 4 manual (`file-loader`) | **Vite** (SPAs) o **Next.js App Router** / **React Router v7** |
| `ReactDOM.render(<App />, el)` | `createRoot(el).render(<App />)` desde `react-dom/client` *(obligatorio en React 19)* |
| `import React from 'react'` en cada archivo JSX | Innecesario desde el *New JSX Transform* |
| `PropTypes` (`prop-types`) | **TypeScript** (validación estática; `propTypes` fue eliminado en React 19) |
| React Router v4 (`Switch`, `component={}`, `Redirect`) | React Router v6/v7 (`<Routes>`, `element={<Page />}`, `<Navigate />`, `useParams`, `useNavigate`) |
| Gestión de estado solo con `setState` local | Estado local + Context/Reducers para UI, **TanStack Query** / **RSC** para estado de servidor, **Zustand** / **Redux Toolkit** para estado global complejo |

> **Código ejecutable y tests en `learning-lab`:** [`frameworks/01-react-19`](../../frameworks/01-react-19/README.md) · [`frameworks/02-nextjs-app-router`](../../frameworks/02-nextjs-app-router/README.md)
