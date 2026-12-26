/**
 * Proyecto Catálogo de Productos — Server Action pura + Revalidación por Tags.
 * Inspirado en `curso-nextjs` (actualizado al modelo FormData + Server Actions de App Router).
 */

import { randomUUID } from 'node:crypto';

export function toSlug(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export class ProductCatalogService {
  #products = new Map();
  #revalidatedTags = [];

  constructor(seed = []) {
    for (const item of seed) {
      this.#products.set(item.id, structuredClone(item));
    }
  }

  get revalidatedTags() {
    return [...this.#revalidatedTags];
  }

  revalidateTag(tag) {
    this.#revalidatedTags.push(tag);
  }

  list() {
    return Array.from(this.#products.values(), (p) => structuredClone(p));
  }

  findByIdOrSlug(param) {
    if (this.#products.has(param)) {
      return structuredClone(this.#products.get(param));
    }
    for (const product of this.#products.values()) {
      if (product.slug === param) {
        return structuredClone(product);
      }
    }
    return null;
  }

  // Firma compatible con `useActionState(createProductAction, initialState)`
  async createProductAction(_prevState, formData) {
    const name = String(formData.get('name') ?? '').trim();
    const priceRaw = Number(formData.get('price'));
    const category = String(formData.get('category') ?? 'general').trim().toLowerCase();

    const fieldErrors = {};
    if (name.length < 3) fieldErrors.name = 'El nombre debe tener al menos 3 caracteres.';
    if (!Number.isFinite(priceRaw) || priceRaw <= 0) {
      fieldErrors.price = 'El precio debe ser un número mayor que 0.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return { ok: false, fieldErrors, product: null };
    }

    const baseSlug = toSlug(name);
    const slugExists = Array.from(this.#products.values()).some((p) => p.slug === baseSlug);
    const slug = slugExists ? `${baseSlug}-${this.#products.size + 1}` : baseSlug;

    const product = {
      id: randomUUID(),
      name,
      slug,
      price: Number(priceRaw.toFixed(2)),
      category,
    };
    this.#products.set(product.id, product);
    this.revalidateTag('products');
    this.revalidateTag(`category:${category}`);

    return { ok: true, fieldErrors: {}, product: structuredClone(product) };
  }
}
