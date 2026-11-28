import { useState } from 'react';
import { formatearMoneda } from '../lib/api';

/**
 * Componente Carrito
 * Props con desestructuración: { items, onSumar, onRestar, onVaciar, onConfirmarPedido, cargandoPedido }
 */
export default function Carrito({
  items = [],
  onSumar,
  onRestar,
  onVaciar,
  onConfirmarPedido,
  cargandoPedido = false
}) {
  const [nombreCliente, setNombreCliente] = useState('Alexandra Gomez');
  const [emailCliente, setEmailCliente] = useState('alexandra.gomez@gmail.com');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // Cálculos de totales
  const totalInversion = items.reduce((acc, it) => acc + it.precio * it.cantidad, 0);
  const ahorroTotalDinero = items.reduce(
    (acc, it) => acc + (it.ahorroDineroMes || 0) * it.cantidad,
    0
  );
  const ahorroTotalKWh = items.reduce(
    (acc, it) => acc + (it.ahorroKWhMes || 0) * it.cantidad,
    0
  );
  const mesesRetorno = ahorroTotalDinero > 0
    ? (totalInversion / ahorroTotalDinero).toFixed(1)
    : '0';

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nombreCliente.trim()) {
      alert('Por favor ingresa tu nombre para el pedido.');
      return;
    }
    if (onConfirmarPedido) {
      onConfirmarPedido({
        cliente: nombreCliente.trim(),
        email: emailCliente.trim(),
        items: items.map(it => ({ id: it.id, cantidad: it.cantidad }))
      });
    }
  };

  return (
    <aside aria-labelledby="titulo-carrito" className="tarjeta-carrito sticky-top" style={{ top: '90px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
        <h2 id="titulo-carrito" className="h5 fw-bold mb-0">🛒 Tu Carrito</h2>
        {items.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={onVaciar}
            title="Vaciar carrito"
          >
            Vaciar
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-4 text-muted">
          <p className="mb-1">Tu carrito de ahorro está vacío.</p>
          <small>Agrega equipos eficientes desde el catálogo.</small>
        </div>
      ) : (
        <>
          <div className="mb-3" style={{ maxHeight: '260px', overflowY: 'auto' }}>
            {items.map((it) => (
              <div key={it.id} className="item-carrito">
                <div style={{ flex: 1, paddingRight: '10px' }}>
                  <h6 className="mb-0 text-truncate" style={{ maxWidth: '160px' }} title={it.nombre}>
                    {it.nombre}
                  </h6>
                  <small className="text-muted">{formatearMoneda(it.precio)} c/u</small>
                </div>
                <div className="d-flex align-items-center gap-1">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm px-2 py-0"
                    onClick={() => onRestar && onRestar(it.id)}
                  >
                    -
                  </button>
                  <span className="px-2 fw-bold">{it.cantidad}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm px-2 py-0"
                    onClick={() => onSumar && onSumar(it.id)}
                  >
                    +
                  </button>
                </div>
                <div className="text-end" style={{ minWidth: '85px' }}>
                  <strong className="d-block">{formatearMoneda(it.precio * it.cantidad)}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="border-top pt-3">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted fw-semibold">Total Inversión:</span>
              <span id="total-carrito" className="fw-bold fs-5 text-dark">
                {formatearMoneda(totalInversion)}
              </span>
            </div>

            <div className="p-3 mb-3 rounded-3" style={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac' }}>
              <div className="small text-muted mb-1">Ahorro Mensual Estimado:</div>
              <div className="fw-bold text-success fs-6 mb-1">
                {formatearMoneda(ahorroTotalDinero)}/mes{' '}
                <span className="badge bg-success">({Math.round(ahorroTotalKWh)} kWh/mes)</span>
              </div>
              <div className="small text-muted mb-1">Tiempo de retorno de inversión:</div>
              <div className="fw-bold text-primary">{mesesRetorno} meses aprox.</div>
              <small className="d-block text-muted" style={{ fontSize: '0.75rem' }}>
                Tarifa base calculada: $1.050 COP / kWh
              </small>
            </div>

            {!mostrarFormulario ? (
              <button
                type="button"
                className="btn btn-success w-100 py-2 fw-bold shadow-sm"
                onClick={() => setMostrarFormulario(true)}
              >
                Confirmar Pedido (POST /api/pedidos)
              </button>
            ) : (
              <form onSubmit={manejarEnvio} className="border p-3 rounded-3 bg-light">
                <h6 className="fw-bold text-success mb-2">Datos para el Pedido</h6>
                <div className="mb-2">
                  <label className="form-label small mb-1 fw-semibold">Nombre del Cliente:</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={nombreCliente}
                    onChange={(e) => setNombreCliente(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label small mb-1 fw-semibold">Email de Contacto:</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={emailCliente}
                    onChange={(e) => setEmailCliente(e.target.value)}
                  />
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-success btn-sm flex-grow-1 fw-bold"
                    disabled={cargandoPedido}
                  >
                    {cargandoPedido ? 'Enviando...' : 'Confirmar y Guardar Pedido'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => setMostrarFormulario(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        </>
      )}
    </aside>
  );
}

// Logica de carrito y retorno energetico revisada por Manuela Montes (@angiemontes-cell)
