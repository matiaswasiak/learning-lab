/**
 * Lección 01 — Next.js App Router: Server Components + Server Actions.
 *
 * Documentación oficial:
 * - https://nextjs.org/docs/app/getting-started/server-and-client-components
 * - https://nextjs.org/docs/app/getting-started/updating-data
 *
 * Referencia estructural: en un proyecto Next.js real, el archivo con `'use server'`
 * y el Client Component (`'use client'`) viven en módulos separados.
 */

// --- app/products/actions.ts ---
// 'use server';
// import { revalidateTag } from 'next/cache';
//
// export async function createProductAction(prevState, formData) {
//   const result = await createProductFromFormData(formData, repository, revalidateTag);
//   return result;
// }

// --- app/products/page.tsx (React Server Component por defecto) ---
export async function ProductsPage({ fetchProducts }: { fetchProducts: () => Promise<Array<{ id: string; name: string; price: number }>> }) {
  // Se ejecuta exclusivamente en el servidor: acceso directo a DB / APIs internas
  const products = await fetchProducts();
  return {
    type: 'section',
    count: products.length,
    products,
  };
}
