import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ProductCatalogService, toSlug } from '../projects/product-catalog/actions.js';

describe('02-nextjs-app-router', () => {
  it('genera slugs limpios removiendo acentos y símbolos', () => {
    assert.equal(toSlug('Palta Orgánica Premium!'), 'palta-organica-premium');
  });

  it('valida FormData en createProductAction, resuelve slugs y dispara revalidateTag', async () => {
    const catalog = new ProductCatalogService();

    const invalidForm = new FormData();
    invalidForm.set('name', 'A');
    invalidForm.set('price', '-5');
    const bad = await catalog.createProductAction(null, invalidForm);
    assert.equal(bad.ok, false);
    assert.ok(bad.fieldErrors.name);
    assert.ok(bad.fieldErrors.price);

    const validForm = new FormData();
    validForm.set('name', 'Palta Hass');
    validForm.set('price', '4.75');
    validForm.set('category', 'Frutas');

    const created = await catalog.createProductAction(null, validForm);
    assert.equal(created.ok, true);
    assert.equal(created.product.slug, 'palta-hass');
    assert.deepEqual(catalog.revalidatedTags, ['products', 'category:frutas']);

    const foundBySlug = catalog.findByIdOrSlug('palta-hass');
    assert.equal(foundBySlug?.id, created.product.id);
  });
});
