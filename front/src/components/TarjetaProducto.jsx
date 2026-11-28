import { formatearMoneda } from '../lib/api';

/**
 * Componente TarjetaProducto
 * Props con desestructuración: { producto, onAgregar }
 */
export default function TarjetaProducto({ producto, onAgregar }) {
  const {
    id,
    nombre,
    categoria,
    precio,
    imagen,
    descripcion,
    ahorroKWhMes,
    ahorroDineroMes,
    mesesRetorno
  } = producto;

  const categoriaLabels = {
    climatizacion: 'Climatización',
    refrigeracion: 'Refrigeración',
    solar: 'Energía Solar',
    lavado: 'Lavado Eficiente',
    iluminacion: 'Iluminación'
  };

  return (
    <article className="card-producto">
      <img
        src={imagen}
        alt={nombre}
        className="img-fluid"
        style={{ height: '190px', width: '100%', objectFit: 'cover' }}
        loading="lazy"
      />
      <div className="card-cuerpo">
        <span className="badge-ahorro mb-2 align-self-start">
          {categoriaLabels[categoria] || categoria}
        </span>
        <h3 className="card-title fs-6 fw-bold mb-1 text-dark">{nombre}</h3>
        <p className="text-muted small mb-2">{descripcion}</p>

        <div className="p-2 mb-3 rounded" style={{ backgroundColor: '#f1f8f4', borderLeft: '3px solid #107c41' }}>
          <div className="d-flex justify-content-between small">
            <span>Ahorro estimado:</span>
            <strong className="text-success">{ahorroKWhMes} kWh/mes</strong>
          </div>
          <div className="d-flex justify-content-between small">
            <span>Dinero ahorrado:</span>
            <strong className="text-success">{formatearMoneda(ahorroDineroMes)}/mes</strong>
          </div>
          {mesesRetorno > 0 && (
            <div className="d-flex justify-content-between small text-muted">
              <span>Amortización:</span>
              <strong className="text-primary">{mesesRetorno} meses</strong>
            </div>
          )}
        </div>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fw-bold fs-5 text-dark">{formatearMoneda(precio)}</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onAgregar && onAgregar(producto)}
          >
            + Agregar
          </button>
        </div>
      </div>
    </article>
  );
}

// Componente modular optimizado por Manuela Montes (@angiemontes-cell)
