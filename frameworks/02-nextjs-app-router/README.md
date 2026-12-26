# 02 — Next.js App Router: React Server Components y Server Actions

Consolida `next-initial-demo` y `curso-nextjs`, migrando conceptualmente del antiguo **Pages Router** (`pages/product/[id].js`, `getServerSideProps`) al **App Router** (`app/`), **React Server Components (RSC)** y **Server Actions (`'use server'`)**.

## Migración Pages Router → App Router

| Patrón anterior (Pages Router) | Estándar actual (App Router) |
|---|---|
| `pages/product/[id].js` + `getStaticProps` | `app/products/[id]/page.tsx` (Server Component `async`) |
| `pages/api/products.js` para mutar un form | Server Action (`'use server'`) + `useActionState` + `revalidateTag` |
| Todo el componente se enviaba al navegador | Solo los archivos con `'use client'` suman JS al bundle del cliente |

## Contenido

* [`lessons/01_rsc_y_server_actions.tsx`](./lessons/01_rsc_y_server_actions.tsx) — Composición moderna de Server Component `async`, Client Component interactivo y Server Action.
* [`projects/product-catalog/actions.js`](./projects/product-catalog/actions.js) — Lógica pura testeable de una Server Action con validación de `FormData`, slugs únicos, búsqueda por `id`/`slug` y tracking de tags revalidados (`revalidateTag`).

## Verificación

```bash
node --test tests/02-nextjs.test.js
```

## Referencias oficiales

* [Next.js App Router](https://nextjs.org/docs/app)
* [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
* [Updating Data with Server Actions](https://nextjs.org/docs/app/getting-started/updating-data)
