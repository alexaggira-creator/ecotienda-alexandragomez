'use client';

import { useState, useEffect } from 'react';
import Encabezado from '../../components/Encabezado';
import {
  obtenerProductos,
  crearProducto,
  eliminarProducto,
  obtenerPedidos,
  formatearMoneda
} from '../../lib/api';

/**
 * Página de Administración (/admin)
 * Cumple:
 * - Formulario para crear un producto (POST /api/productos) con validación
 * - Tabla para listar y borrar productos (DELETE /api/productos/:id)
 * - Sección de visualización de pedidos registrados (GET /api/pedidos)
 */
export default function PaginaAdmin() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Estado del formulario para crear nuevo producto
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '',
    categoria: 'climatizacion',
    precio: '',
    potenciaVieja: '',
    potenciaNueva: '',
    horasDia: '8',
    imagen: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80',
    descripcion: ''
  });

  const [guardando, setGuardando] = useState(false);

  // Carga inicial de datos
  const cargarDatos = async () => {
    setCargando(true);
    setErrorApi(null);
    try {
      const [listaProds, listaPeds] = await Promise.all([
        obtenerProductos(),
        obtenerPedidos().catch(() => [])
      ]);
      setProductos(listaProds);
      setPedidos(listaPeds);
    } catch (err) {
      setErrorApi('No se pudo conectar con la API de Voltaica. Verifica que el backend esté activo.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const manejarCambioInput = (e) => {
    const { name, value } = e.target;
    setNuevoProducto((prev) => ({ ...prev, [name]: value }));
  };

  // Crear producto (POST)
  const manejarCrearProducto = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setMensaje(null);
    try {
      const res = await crearProducto(nuevoProducto);
      setMensaje({
        tipo: 'success',
        texto: `✅ Producto "${res.nombre}" (ID: ${res.id}) creado exitosamente en la base de datos SQLite.`
      });
      // Limpiar formulario y recargar
      setNuevoProducto({
        nombre: '',
        categoria: 'climatizacion',
        precio: '',
        potenciaVieja: '',
        potenciaNueva: '',
        horasDia: '8',
        imagen: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80',
        descripcion: ''
      });
      await cargarDatos();
    } catch (err) {
      setMensaje({ tipo: 'danger', texto: `❌ Error al crear producto: ${err.message}` });
    } finally {
      setGuardando(false);
    }
  };

  // Borrar producto (DELETE)
  const manejarEliminarProducto = async (id, nombre) => {
    if (!confirm(`¿Estás segura de eliminar el producto "${nombre}" (ID: ${id})?`)) return;
    try {
      await eliminarProducto(id);
      setMensaje({
        tipo: 'warning',
        texto: `🗑️ Producto "${nombre}" (ID: ${id}) eliminado correctamente.`
      });
      await cargarDatos();
    } catch (err) {
      alert(`Error al eliminar: ${err.message}`);
    }
  };

  return (
    <>
      <Encabezado paginaActiva="admin" />

      <main className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <span className="badge bg-primary px-3 py-1 mb-2">PANEL DE CONTROL</span>
            <h1 className="display-6 fw-bold mb-0">Administración de Productos y Pedidos</h1>
            <p className="text-muted mb-0">Gestión CRUD conectada a la API REST de Voltaica.</p>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={cargarDatos}
            disabled={cargando}
          >
            🔄 Actualizar Datos
          </button>
        </div>

        {mensaje && (
          <div className={`alert alert-${mensaje.tipo} alert-dismissible fade show rounded-3 shadow-sm`} role="alert">
            {mensaje.texto}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMensaje(null)}
              aria-label="Cerrar"
            ></button>
          </div>
        )}

        {errorApi && (
          <div className="alert alert-danger rounded-4 p-4 shadow-sm" role="alert">
            <h4 className="alert-heading fw-bold">⚠️ Conexión no disponible</h4>
            <p>{errorApi}</p>
          </div>
        )}

        <div className="row g-4">
          {/* Formulario para Crear Producto (POST) */}
          <div className="col-lg-5">
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
              <h2 className="h4 fw-bold text-success mb-3">➕ Crear Nuevo Producto (POST)</h2>
              <form onSubmit={manejarCrearProducto}>
                <div className="mb-3">
                  <label className="form-label fw-bold small">Nombre del Producto:</label>
                  <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    value={nuevoProducto.nombre}
                    onChange={manejarCambioInput}
                    placeholder="Ej. Termotanque Solar 200L"
                    required
                  />
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label fw-bold small">Categoría:</label>
                    <select
                      name="categoria"
                      className="form-select"
                      value={nuevoProducto.categoria}
                      onChange={manejarCambioInput}
                    >
                      <option value="climatizacion">Climatización</option>
                      <option value="refrigeracion">Refrigeración</option>
                      <option value="solar">Energía Solar</option>
                      <option value="lavado">Lavado Eficiente</option>
                      <option value="iluminacion">Iluminación</option>
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-bold small">Precio ($ COP):</label>
                    <input
                      type="number"
                      name="precio"
                      className="form-control"
                      value={nuevoProducto.precio}
                      onChange={manejarCambioInput}
                      placeholder="1850000"
                      min="1000"
                      required
                    />
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <label className="form-label fw-bold small">Pot. Vieja (W):</label>
                    <input
                      type="number"
                      name="potenciaVieja"
                      className="form-control"
                      value={nuevoProducto.potenciaVieja}
                      onChange={manejarCambioInput}
                      placeholder="1500"
                      min="0"
                      required
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-bold small">Pot. Nueva (W):</label>
                    <input
                      type="number"
                      name="potenciaNueva"
                      className="form-control"
                      value={nuevoProducto.potenciaNueva}
                      onChange={manejarCambioInput}
                      placeholder="450"
                      min="0"
                      required
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-bold small">Horas/Día:</label>
                    <input
                      type="number"
                      name="horasDia"
                      className="form-control"
                      value={nuevoProducto.horasDia}
                      onChange={manejarCambioInput}
                      min="1"
                      max="24"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold small">URL de Imagen:</label>
                  <input
                    type="url"
                    name="imagen"
                    className="form-control"
                    value={nuevoProducto.imagen}
                    onChange={manejarCambioInput}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold small">Descripción del Equipo:</label>
                  <textarea
                    name="descripcion"
                    className="form-control"
                    rows="3"
                    value={nuevoProducto.descripcion}
                    onChange={manejarCambioInput}
                    placeholder="Detalles sobre eficiencia, motor Inverter, certificación..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-success w-100 py-2 fw-bold"
                  disabled={guardando}
                >
                  {guardando ? 'Guardando en SQLite...' : 'Guardar Producto en la API'}
                </button>
              </form>
            </div>
          </div>

          {/* Tabla de Productos Existentes (DELETE) */}
          <div className="col-lg-7">
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h4 fw-bold text-dark mb-0">📋 Inventario de Productos</h2>
                <span className="badge bg-secondary">{productos.length} registrados</span>
              </div>

              {cargando ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status"></div>
                </div>
              ) : (
                <div className="table-responsive" style={{ maxHeight: '420px', overflowY: 'auto' }}>
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Precio</th>
                        <th>Ahorro Mes</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productos.map((prod) => (
                        <tr key={prod.id}>
                          <td className="fw-bold">{prod.id}</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={prod.imagen}
                                alt={prod.nombre}
                                style={{ width: '38px', height: '38px', objectFit: 'cover', borderRadius: '6px' }}
                              />
                              <span className="small fw-semibold text-truncate" style={{ maxWidth: '140px' }}>
                                {prod.nombre}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-light text-dark border small">{prod.categoria}</span>
                          </td>
                          <td className="small fw-bold">{formatearMoneda(prod.precio)}</td>
                          <td className="small text-success">
                            {prod.ahorroKWhMes ? `${prod.ahorroKWhMes} kWh` : '-'}
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm py-0 px-2"
                              onClick={() => manejarEliminarProducto(prod.id, prod.nombre)}
                              title="Borrar producto (DELETE)"
                            >
                              🗑️ Borrar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Visualización de Pedidos */}
            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
              <h2 className="h5 fw-bold text-dark mb-3">📦 Pedidos Registrados (GET /api/pedidos)</h2>
              {pedidos.length === 0 ? (
                <p className="text-muted small mb-0">Aún no se han registrado pedidos en la tienda.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-sm table-bordered align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Cliente</th>
                        <th>Fecha</th>
                        <th>Total</th>
                        <th>Items</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pedidos.map((ped) => (
                        <tr key={ped.id}>
                          <td className="fw-bold">{ped.id}</td>
                          <td>{ped.cliente}</td>
                          <td className="small text-muted">{new Date(ped.fecha).toLocaleString('es-CO')}</td>
                          <td className="fw-bold text-success">{formatearMoneda(ped.total)}</td>
                          <td className="small">
                            {ped.items?.length || 0} producto(s)
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1 fw-bold">Voltaica &copy; 2026 - Soluciones Energéticas Inteligentes</p>
          <p className="small text-muted mb-0">
            Evidencia de Aprendizaje EA3 | Alexandra Gómez
          </p>
        </div>
      </footer>
    </>
  );
}
