import express from 'express';
import cors from 'cors';
import { routerProductos } from './rutas/rutasProductos.js';
import { routerPedidos } from './rutas/rutasPedidos.js';

const app = express();
const PUERTO = process.env.PORT || 3001;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Logger simple de peticiones en consola
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Rutas de la API
app.use('/api/productos', routerProductos);
app.use('/api/pedidos', routerPedidos);

// Endpoint de estado
app.get('/api/estado', (req, res) => {
  res.status(200).json({
    nombre: 'Voltaica API REST',
    version: '1.0.0',
    estado: 'activa',
    fecha: new Date().toISOString()
  });
});

// Middleware 404 para rutas desconocidas
app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.method} ${req.url} no encontrada en la API.` });
});

// Inicio del servidor solo si se ejecuta directamente
if (process.env.NODE_ENV !== 'test') {
  app.listen(PUERTO, () => {
    console.log(`⚡ API Voltaica corriendo en http://localhost:${PUERTO}`);
    console.log(`📡 Endpoints disponibles en /api/productos y /api/pedidos`);
  });
}

export default app;
