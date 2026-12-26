import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { MiniDataLoader } from '../lessons/01_sdl_resolvers_y_dataloader.js';
import { createCrmGraphQLServer } from '../projects/crm-graphql/server.js';

describe('04-graphql-y-crm', () => {
  it('agrupa múltiples lecturas concurrentes en 1 solo batch con MiniDataLoader', async () => {
    let batchCount = 0;
    const records = new Map([
      ['p1', { id: 'p1', name: 'Monitor' }],
      ['p2', { id: 'p2', name: 'Teclado' }],
    ]);

    const loader = new MiniDataLoader(async (keys) => {
      batchCount += 1;
      return keys.map((k) => records.get(k) ?? null);
    });

    const [a, b, aCached, missing] = await Promise.all([
      loader.load('p1'),
      loader.load('p2'),
      loader.load('p1'),
      loader.load('p999'),
    ]);

    assert.equal(batchCount, 1);
    assert.equal(a.name, 'Monitor');
    assert.equal(b.name, 'Teclado');
    assert.deepEqual(aCached, a);
    assert.equal(missing, null);
  });

  describe('CRM GraphQL HTTP endpoint', () => {
    let server;
    let endpoint;

    before(async () => {
      server = createCrmGraphQLServer();
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      endpoint = `http://127.0.0.1:${server.address().port}/graphql`;
    });

    after(async () => {
      await new Promise((resolve) => server.close(resolve));
    });

    async function gql(query, variables = {}, sellerId) {
      const headers = { 'Content-Type': 'application/json' };
      if (sellerId) headers['x-seller-id'] = sellerId;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables }),
      });
      assert.equal(res.status, 200);
      return res.json();
    }

    it('crea productos, clientes por vendedor y pedidos con descuento atómico de stock', async () => {
      // 1. Crear producto
      const prodRes = await gql(
        'mutation { nuevoProducto(input: $input) { id nombre existencia precio } }',
        { input: { nombre: 'Laptop Pro', existencia: 5, precio: 1500 } },
      );
      assert.equal(prodRes.errors, undefined);
      const laptop = prodRes.data.nuevoProducto;
      assert.equal(laptop.existencia, 5);

      // 2. Crear cliente autenticado como seller-1
      const cliRes = await gql(
        'mutation { nuevoCliente(input: $input) { id nombre email } }',
        { input: { nombre: 'Carla', empresa: 'TechSA', email: 'carla@techsa.com' } },
        'seller-1',
      );
      const cliente = cliRes.data.nuevoCliente;

      // 3. Crear pedido válido (descuenta 2 unidades)
      const orderRes = await gql(
        'mutation { nuevoPedido(input: $input) { id total estado } }',
        { input: { clienteId: cliente.id, items: [{ productoId: laptop.id, cantidad: 2 }] } },
        'seller-1',
      );
      assert.equal(orderRes.data.nuevoPedido.total, 3000);
      assert.equal(orderRes.data.nuevoPedido.estado, 'PENDIENTE');

      // 4. Stock insuficiente debe fallar y no descontar
      const overStockRes = await gql(
        'mutation { nuevoPedido(input: $input) { id total } }',
        { input: { clienteId: cliente.id, items: [{ productoId: laptop.id, cantidad: 10 }] } },
        'seller-1',
      );
      assert.ok(overStockRes.errors?.[0]?.message.includes('Stock insuficiente'));

      // 5. Otro vendedor NO puede crear pedidos ni listar clientes de seller-1
      const otherSellerOrder = await gql(
        'mutation { nuevoPedido(input: $input) { id } }',
        { input: { clienteId: cliente.id, items: [{ productoId: laptop.id, cantidad: 1 }] } },
        'seller-2',
      );
      assert.ok(otherSellerOrder.errors?.[0]?.message.includes('permisos'));

      const seller2Clients = await gql(
        'query { obtenerClientesVendedor { id nombre } }',
        {},
        'seller-2',
      );
      assert.deepEqual(seller2Clients.data.obtenerClientesVendedor, []);

      // 6. Verificar stock restante exacto = 3
      const products = await gql('query { obtenerProductos { id existencia } }');
      assert.equal(products.data.obtenerProductos[0].existencia, 3);
    });
  });
});
