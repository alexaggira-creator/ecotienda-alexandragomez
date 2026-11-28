import { RepositorioPedidos } from '../repositorios/repositorioPedidos.js';
import { RepositorioProductos } from '../repositorios/repositorioProductos.js';

export const ServicioPedidos = {
  listar() {
    return RepositorioPedidos.listar();
  },

  obtenerPorId(id) {
    const numId = Number(id);
    if (!numId || isNaN(numId)) return null;
    return RepositorioPedidos.obtenerPorId(numId);
  },

  crear({ cliente, email, items }) {
    if (!cliente || typeof cliente !== 'string' || cliente.trim().length < 3) {
      const err = new Error('El nombre del cliente debe tener al menos 3 caracteres.');
      err.codigo = 400;
      throw err;
    }

    if (!Array.isArray(items) || items.length === 0) {
      const err = new Error('El pedido debe incluir al menos un producto en el carrito.');
      err.codigo = 400;
      throw err;
    }

    // Calcular y validar total con los productos reales
    let totalCalculado = 0;
    const itemsProcesados = [];

    for (const item of items) {
      const prodId = Number(item.id);
      const cantidad = Number(item.cantidad) || 1;
      const producto = RepositorioProductos.obtenerPorId(prodId);

      if (!producto) {
        const err = new Error(`El producto con ID ${item.id} no existe.`);
        err.codigo = 400;
        throw err;
      }

      const subtotal = producto.precio * cantidad;
      totalCalculado += subtotal;
      itemsProcesados.push({
        id: producto.id,
        nombre: producto.nombre,
        categoria: producto.categoria,
        precioUnitario: producto.precio,
        cantidad,
        subtotal
      });
    }

    const nuevoPedido = RepositorioPedidos.crear({
      cliente: cliente.trim(),
      email: email ? email.trim() : '',
      total: totalCalculado,
      items: itemsProcesados
    });

    return nuevoPedido;
  }
};
