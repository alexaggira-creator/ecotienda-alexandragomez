'use client';

import { useState, useEffect } from 'react';
import Encabezado from '../../components/Encabezado';
import Filtros from '../../components/Filtros';
import TarjetaProducto from '../../components/TarjetaProducto';
import Carrito from '../../components/Carrito';
import { obtenerProductos, crearPedido } from '../../lib/api';

/**
 * Página Catálogo (/catalogo)
 * Cumple:
 * - useState para productos, categoría, búsqueda, carrito, estados de carga y error
 * - useEffect y fetch (async/await) para cargar productos desde la API
 * - Manejo de error si la API no responde
 * - Confirmar pedido (POST /api/pedidos)
 */
export default function PaginaCatalogo() {
  const [productos, setProductos] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);
  const [cargandoPedido, setCargandoPedido] = useState(false);

  // Carga de productos desde la API con useEffect
  useEffect(() => {
    let montado = true;
    async function cargar() {
      setCargando(true);
      setErrorApi(null);
      try {
        const datos = await obtenerProductos(categoriaSeleccionada);
        if (montado) {
          setProductos(datos);
        }
      } catch (err) {
        if (montado) {
          setErrorApi(
            'No fue posible comunicarse con la API de Voltaica (http://localhost:3001/api/productos). Asegúrate de que el backend esté ejecutándose con "npm start" en la carpeta api/.'
          );
        }
      } finally {
        if (montado) setCargando(false);
      }
    }
    cargar();
    return () => {
      montado = false;
    };
  }, [categoriaSeleccionada]);

  // Filtrado reactivo en memoria por texto de búsqueda
  const productosFiltrados = productos.filter((prod) => {
    const texto = busqueda.toLowerCase().trim();
    if (!texto) return true;
    return (
      prod.nombre.toLowerCase().includes(texto) ||
      (prod.descripcion && prod.descripcion.toLowerCase().includes(texto)) ||
      (prod.categoria && prod.categoria.toLowerCase().includes(texto))
    );
  });

  // Operaciones del carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((actual) => {
      const existe = actual.find((it) => it.id === producto.id);
      if (existe) {
        return actual.map((it) =>
          it.id === producto.id ? { ...it, cantidad: it.cantidad + 1 } : it
        );
      }
      return [...actual, { ...producto, cantidad: 1 }];
    });
  };

  const sumarCantidad = (id) => {
    setCarrito((actual) =>
      actual.map((it) => (it.id === id ? { ...it, cantidad: it.cantidad + 1 } : it))
    );
  };

  const restarCantidad = (id) => {
    setCarrito((actual) =>
      actual
        .map((it) => (it.id === id ? { ...it, cantidad: it.cantidad - 1 } : it))
        .filter((it) => it.cantidad > 0)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  // Enviar pedido con POST /api/pedidos
  const confirmarPedido = async (datosPedido) => {
    setCargandoPedido(true);
    setMensajeExito(null);
    try {
      const respuesta = await crearPedido(datosPedido);
      setMensajeExito(
        `¡Pedido #${respuesta.id} confirmado con éxito para ${respuesta.cliente}! Total: $${Number(
          respuesta.total
        ).toLocaleString('es-CO')} COP.`
      );
      setCarrito([]);
    } catch (err) {
      alert(`Error al procesar el pedido: ${err.message}`);
    } finally {
      setCargandoPedido(false);
    }
  };

  const totalItemsCarrito = carrito.reduce((acc, it) => acc + it.cantidad, 0);

  return (
    <>
      <Encabezado paginaActiva="catalogo" cantidadCarrito={totalItemsCarrito} />

      <main className="container my-4">
        <div className="text-center mb-4">
          <span className="badge bg-success-subtle text-success border border-success px-3 py-1 fw-bold mb-2">
            ECO-CATÁLOGO INTELIGENTE CON API
          </span>
          <h1 className="display-6 fw-bold">Catálogo de Equipos de Alta Eficiencia</h1>
          <p className="text-muted col-lg-7 mx-auto">
            Datos obtenidos directamente desde la API REST en capas conectada a SQLite local.
          </p>
        </div>

        {/* Notificación de éxito al crear pedido */}
        {mensajeExito && (
          <div className="alert alert-success alert-dismissible fade show rounded-3 shadow-sm" role="alert">
            <h5 className="alert-heading fw-bold mb-1">🎉 ¡Pedido Registrado con Éxito!</h5>
            <p className="mb-0">{mensajeExito}</p>
            <button
              type="button"
              className="btn-close"
              onClick={() => setMensajeExito(null)}
              aria-label="Cerrar"
            ></button>
          </div>
        )}

        {/* Componente Filtros */}
        <Filtros
          categoriaSeleccionada={categoriaSeleccionada}
          onSeleccionarCategoria={setCategoriaSeleccionada}
          busqueda={busqueda}
          onCambiarBusqueda={setBusqueda}
        />

        {/* Contenedor principal: Catálogo y Carrito */}
        <div className="contenedor-tienda">
          <section aria-labelledby="titulo-catalogo">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h2 id="titulo-catalogo" className="h5 fw-bold mb-0">
                Equipos Disponibles
              </h2>
              <span className="badge bg-secondary">
                {cargando
                  ? 'Cargando...'
                  : `${productosFiltrados.length} equipos`}
              </span>
            </div>

            {/* Manejo de errores de la API */}
            {errorApi && (
              <div className="alert alert-danger rounded-4 p-4 shadow-sm" role="alert">
                <h4 className="alert-heading fw-bold">⚠️ Error de Conexión con la API</h4>
                <p>{errorApi}</p>
                <hr />
                <p className="mb-0 small">
                  Paso para solucionar: abre una terminal en la carpeta <code>api/</code> y ejecuta:{' '}
                  <code>npm run crear-bd</code> y luego <code>npm start</code>.
                </p>
              </div>
            )}

            {/* Spinner de carga */}
            {cargando && !errorApi && (
              <div className="text-center py-5">
                <div className="spinner-border text-success" role="status">
                  <span className="visually-hidden">Cargando productos...</span>
                </div>
                <p className="text-muted mt-2">Consultando API de Voltaica (node:sqlite)...</p>
              </div>
            )}

            {/* Grid de productos */}
            {!cargando && !errorApi && (
              <>
                {productosFiltrados.length === 0 ? (
                  <div className="text-center py-5 bg-white rounded-4 border">
                    <p className="text-muted fs-5 mb-2">
                      No se encontraron equipos con los criterios seleccionados.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline-success btn-sm"
                      onClick={() => {
                        setCategoriaSeleccionada('todas');
                        setBusqueda('');
                      }}
                    >
                      Restablecer filtros
                    </button>
                  </div>
                ) : (
                  <div className="catalogo-grid">
                    {productosFiltrados.map((producto) => (
                      <TarjetaProducto
                        key={producto.id}
                        producto={producto}
                        onAgregar={agregarAlCarrito}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>

          {/* Componente Carrito */}
          <Carrito
            items={carrito}
            onSumar={sumarCantidad}
            onRestar={restarCantidad}
            onVaciar={vaciarCarrito}
            onConfirmarPedido={confirmarPedido}
            cargandoPedido={cargandoPedido}
          />
        </div>
      </main>

      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1 fw-bold">Voltaica &copy; 2026 - Soluciones Energéticas Inteligentes</p>
          <p className="small text-muted mb-0">
            Evidencia de Aprendizaje EA3 | React & Next.js + API Express | Alexandra Gómez
          </p>
        </div>
      </footer>
    </>
  );
}
