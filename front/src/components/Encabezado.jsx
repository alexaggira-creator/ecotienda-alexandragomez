import Link from 'next/link';

/**
 * Componente Encabezado
 * Props con desestructuración: { paginaActiva, cantidadCarrito }
 */
export default function Encabezado({ paginaActiva = 'inicio', cantidadCarrito = 0 }) {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light sticky-top">
        <div className="container">
          <Link href="/" className="navbar-brand">
            <span className="icono-rayo">⚡</span> Voltaica
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuPrincipal"
            aria-controls="menuPrincipal"
            aria-expanded="false"
            aria-label="Abrir navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menuPrincipal">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 menu-navegacion">
              <li className="nav-item">
                <Link
                  href="/"
                  className={`nav-link ${paginaActiva === 'inicio' ? 'active' : ''}`}
                >
                  Inicio
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/catalogo"
                  className={`nav-link ${paginaActiva === 'catalogo' ? 'active' : ''}`}
                >
                  Catálogo y Carrito
                  {cantidadCarrito > 0 && (
                    <span className="badge bg-success ms-1 rounded-pill">{cantidadCarrito}</span>
                  )}
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/admin"
                  className={`nav-link ${paginaActiva === 'admin' ? 'active' : ''}`}
                >
                  Administración
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/nosotros"
                  className={`nav-link ${paginaActiva === 'nosotros' ? 'active' : ''}`}
                >
                  Nosotros
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  href="/contacto"
                  className={`nav-link ${paginaActiva === 'contacto' ? 'active' : ''}`}
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
