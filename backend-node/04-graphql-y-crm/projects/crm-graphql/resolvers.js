/**
 * Resolvers de negocio del proyecto CRMGraphQL (Productos, Clientes y Pedidos).
 */

import { randomUUID } from 'node:crypto';

export function createCrmState() {
  return {
    productos: new Map(),
    clientes: new Map(),
    pedidos: new Map(),
  };
}

function requireSeller(context) {
  if (!context?.user?.id) {
    throw new Error('Autenticación requerida: falta usuario vendedor en el contexto.');
  }
  return context.user.id;
}

export function createCrmResolvers(state) {
  return {
    Query: {
      obtenerProductos: () => Array.from(state.productos.values(), (p) => ({ ...p })),

      obtenerClientesVendedor: (_parent, _args, context) => {
        const vendedorId = requireSeller(context);
        return Array.from(state.clientes.values())
          .filter((c) => c.vendedorId === vendedorId)
          .map((c) => ({ ...c }));
      },

      obtenerPedidosVendedor: (_parent, _args, context) => {
        const vendedorId = requireSeller(context);
        return Array.from(state.pedidos.values())
          .filter((p) => p.vendedorId === vendedorId)
          .map((p) => structuredClone(p));
      },
    },

    Mutation: {
      nuevoProducto: (_parent, { input }) => {
        if (!input || typeof input.nombre !== 'string' || input.nombre.trim().length < 2) {
          throw new Error('El nombre del producto debe tener al menos 2 caracteres.');
        }
        if (!Number.isInteger(input.existencia) || input.existencia < 0) {
          throw new Error('La existencia debe ser un entero >= 0.');
        }
        if (typeof input.precio !== 'number' || input.precio <= 0) {
          throw new Error('El precio debe ser mayor que 0.');
        }

        const producto = {
          id: randomUUID(),
          nombre: input.nombre.trim(),
          existencia: input.existencia,
          precio: input.precio,
        };
        state.productos.set(producto.id, producto);
        return { ...producto };
      },

      nuevoCliente: (_parent, { input }, context) => {
        const vendedorId = requireSeller(context);
        if (!input?.email?.includes('@')) {
          throw new Error('Email de cliente inválido.');
        }
        for (const existing of state.clientes.values()) {
          if (existing.email === input.email.toLowerCase()) {
            throw new Error(`El cliente con email ${input.email} ya existe.`);
          }
        }

        const cliente = {
          id: randomUUID(),
          nombre: input.nombre.trim(),
          empresa: input.empresa.trim(),
          email: input.email.trim().toLowerCase(),
          vendedorId,
        };
        state.clientes.set(cliente.id, cliente);
        return { ...cliente };
      },

      nuevoPedido: (_parent, { input }, context) => {
        const vendedorId = requireSeller(context);
        const cliente = state.clientes.get(input?.clienteId);
        if (!cliente) {
          throw new Error('El cliente indicado no existe.');
        }
        if (cliente.vendedorId !== vendedorId) {
          throw new Error('No tienes permisos para crear pedidos de un cliente de otro vendedor.');
        }
        if (!Array.isArray(input.items) || input.items.length === 0) {
          throw new Error('El pedido debe contener al menos un producto.');
        }

        // Fase 1: validar todo antes de mutar stock (atomicidad)
        const resolvedItems = [];
        let total = 0;
        for (const item of input.items) {
          const producto = state.productos.get(item.productoId);
          if (!producto) {
            throw new Error(`Producto "${item.productoId}" no encontrado.`);
          }
          if (!Number.isInteger(item.cantidad) || item.cantidad <= 0) {
            throw new Error('La cantidad debe ser un entero positivo.');
          }
          if (item.cantidad > producto.existencia) {
            throw new Error(
              `Stock insuficiente para "${producto.nombre}" (disponible: ${producto.existencia}).`,
            );
          }
          resolvedItems.push({
            producto,
            cantidad: item.cantidad,
            precioUnitario: producto.precio,
          });
          total += producto.precio * item.cantidad;
        }

        // Fase 2: descontar stock y registrar pedido
        for (const entry of resolvedItems) {
          entry.producto.existencia -= entry.cantidad;
        }

        const pedido = {
          id: randomUUID(),
          clienteId: cliente.id,
          vendedorId,
          items: resolvedItems.map(({ producto, cantidad, precioUnitario }) => ({
            productoId: producto.id,
            cantidad,
            precioUnitario,
          })),
          total: Number(total.toFixed(2)),
          estado: 'PENDIENTE',
        };
        state.pedidos.set(pedido.id, pedido);
        return structuredClone(pedido);
      },
    },
  };
}
