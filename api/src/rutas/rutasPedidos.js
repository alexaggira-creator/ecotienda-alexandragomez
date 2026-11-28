import { Router } from 'express';
import { ServicioPedidos } from '../servicios/servicioPedidos.js';

export const routerPedidos = Router();

// GET /api/pedidos - Lista los pedidos
routerPedidos.get('/', (req, res) => {
  try {
    const pedidos = ServicioPedidos.listar();
    res.status(200).json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/pedidos/:id - Obtiene un pedido por id
routerPedidos.get('/:id', (req, res) => {
  try {
    const pedido = ServicioPedidos.obtenerPorId(req.params.id);
    if (!pedido) {
      return res.status(404).json({ error: `Pedido con ID ${req.params.id} no encontrado.` });
    }
    res.status(200).json(pedido);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/pedidos - Guarda un pedido con los productos del carrito
routerPedidos.post('/', (req, res) => {
  try {
    const nuevoPedido = ServicioPedidos.crear(req.body);
    res.status(201).json(nuevoPedido);
  } catch (error) {
    res.status(error.codigo || 400).json({ error: error.message });
  }
});
