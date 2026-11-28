import { Router } from 'express';
import { ServicioProductos } from '../servicios/servicioProductos.js';

export const routerProductos = Router();

// GET /api/productos - Lista con filtro opcional ?categoria=
routerProductos.get('/', (req, res) => {
  try {
    const { categoria } = req.query;
    const productos = ServicioProductos.listar(categoria);
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/productos/:id - Un producto o 404
routerProductos.get('/:id', (req, res) => {
  try {
    const producto = ServicioProductos.obtenerPorId(req.params.id);
    if (!producto) {
      return res.status(404).json({ error: `Producto con ID ${req.params.id} no encontrado.` });
    }
    res.status(200).json(producto);
  } catch (error) {
    res.status(error.codigo || 500).json({ error: error.message });
  }
});

// POST /api/productos - Crea un producto con validación (400 si datos inválidos)
routerProductos.post('/', (req, res) => {
  try {
    const nuevo = ServicioProductos.crear(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(error.codigo || 400).json({
      error: error.message,
      detalles: error.detalles || []
    });
  }
});

// PUT /api/productos/:id - Modifica un producto
routerProductos.put('/:id', (req, res) => {
  try {
    const actualizado = ServicioProductos.actualizar(req.params.id, req.body);
    res.status(200).json(actualizado);
  } catch (error) {
    res.status(error.codigo || 400).json({
      error: error.message,
      detalles: error.detalles || []
    });
  }
});

// DELETE /api/productos/:id - Borra un producto
routerProductos.delete('/:id', (req, res) => {
  try {
    const resultado = ServicioProductos.eliminar(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    res.status(error.codigo || 404).json({ error: error.message });
  }
});
