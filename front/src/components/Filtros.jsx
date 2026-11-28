/**
 * Componente Filtros
 * Props con desestructuración: { categoriaSeleccionada, onSeleccionarCategoria, busqueda, onCambiarBusqueda }
 */
export default function Filtros({
  categoriaSeleccionada,
  onSeleccionarCategoria,
  busqueda,
  onCambiarBusqueda
}) {
  const categorias = [
    { id: 'todas', etiqueta: 'Todas las Categorías' },
    { id: 'climatizacion', etiqueta: 'Climatización' },
    { id: 'refrigeracion', etiqueta: 'Refrigeración' },
    { id: 'solar', etiqueta: 'Energía Solar' },
    { id: 'lavado', etiqueta: 'Lavado Eficiente' }
  ];

  return (
    <section aria-label="Filtros y buscador de productos" className="mb-4">
      {/* Buscador reactivo */}
      <div className="d-flex justify-content-center mb-3">
        <div className="w-100 text-center">
          <label htmlFor="buscador-input" className="visually-hidden">
            Buscar equipos eficientes
          </label>
          <input
            type="text"
            id="buscador-input"
            value={busqueda}
            onChange={(e) => onCambiarBusqueda && onCambiarBusqueda(e.target.value)}
            placeholder="🔍 Buscar por nombre, tecnología (ej. Inverter, Solar)..."
            autoComplete="off"
          />
        </div>
      </div>

      {/* Botones de filtro de categoría */}
      <div className="contenedor-filtros">
        {categorias.map(({ id, etiqueta }) => (
          <button
            key={id}
            type="button"
            className={categoriaSeleccionada === id ? 'activo' : ''}
            onClick={() => onSeleccionarCategoria && onSeleccionarCategoria(id)}
          >
            {etiqueta}
          </button>
        ))}
      </div>
    </section>
  );
}
