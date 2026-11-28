import Encabezado from '../../components/Encabezado';

export default function PaginaNosotros() {
  return (
    <>
      <Encabezado paginaActiva="nosotros" />

      <main className="container my-5">
        <div className="text-center mb-5">
          <span className="badge bg-success px-3 py-2 fw-bold mb-2 text-uppercase">
            EQUIPO DE DESARROLLO VOLTAICA
          </span>
          <h1 className="display-6 fw-bold">Equipo de Trabajo · Voltaica</h1>
          <p className="text-muted col-lg-8 mx-auto">
            Proyecto desarrollado de forma colaborativa para la Evidencia de Aprendizaje EA3, con
            arquitectura por capas, backend en Express + SQLite y frontend en Next.js / React.
          </p>
        </div>

        {/* Tarjetas del Equipo de Trabajo */}
        <div className="row g-4 justify-content-center">
          {/* Integrante 1: Alexandra Gómez */}
          <div className="col-md-6 col-lg-5">
            <div className="card card-perfil shadow-lg border-0 p-4 h-100">
              <div className="d-flex flex-column align-items-center text-center">
                <div className="avatar-circular bg-gradient-success text-white d-flex align-items-center justify-content-center mb-3">
                  AG
                </div>
                <span className="badge bg-primary px-3 py-1 mb-2">Líder Backend & Arquitectura de Datos</span>
                <h2 className="h4 fw-bold mb-1 text-dark">Alexandra Gómez</h2>
                <p className="text-muted small mb-1">
                  <strong>GitHub:</strong>{' '}
                  <a
                    href="https://github.com/alexaggira-creator"
                    target="_blank"
                    rel="noreferrer"
                    className="text-decoration-none text-success fw-bold"
                  >
                    @alexaggira-creator
                  </a>
                </p>
                <p className="text-secondary small fw-semibold mb-3">alexandra.gomez@est.iudigital.edu.co</p>
                <p className="text-secondary small mb-3">
                  Diseñó e implementó la arquitectura monolítica por capas de la API REST (Rutas, Servicios y Repositorio),
                  la conexión y consultas SQL con <code>node:sqlite</code>, el script <code>npm run crear-bd</code> con
                  cálculos algorítmicos de eficiencia energética, y la auditoría de seguridad <code>npm audit</code> con 0
                  vulnerabilidades.
                </p>
                <div className="d-flex flex-wrap gap-1 justify-content-center mt-auto">
                  <span className="badge bg-light text-dark border small">Express 5</span>
                  <span className="badge bg-light text-dark border small">SQLite (node:sqlite)</span>
                  <span className="badge bg-light text-dark border small">API por Capas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Integrante 2: Manuela Montes */}
          <div className="col-md-6 col-lg-5">
            <div className="card card-perfil shadow-lg border-0 p-4 h-100">
              <div className="d-flex flex-column align-items-center text-center">
                <div
                  className="avatar-circular bg-gradient-primary text-white d-flex align-items-center justify-content-center mb-3"
                  style={{ background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)' }}
                >
                  MM
                </div>
                <span className="badge bg-success px-3 py-1 mb-2">Líder Frontend & Componentes React</span>
                <h2 className="h4 fw-bold mb-1 text-dark">Manuela Montes</h2>
                <p className="text-muted small mb-1">
                  <strong>GitHub:</strong>{' '}
                  <a
                    href="https://github.com/angiemontes-cell"
                    target="_blank"
                    rel="noreferrer"
                    className="text-decoration-none text-primary fw-bold"
                  >
                    @angiemontes-cell
                  </a>
                </p>
                <p className="text-secondary small fw-semibold mb-3">angie.montes@est.iudigital.edu.co</p>
                <p className="text-secondary small mb-3">
                  Construyó los componentes modulares de la interfaz en React (Encabezado, TarjetaProducto, Filtros y Carrito)
                  con desestructuración de props, la integración del cliente HTTP <code>lib/api.js</code> con fetch asíncrono,
                  la gestión del estado global con <code>useState</code> / <code>useEffect</code>, y la exportación estática en Next.js.
                </p>
                <div className="d-flex flex-wrap gap-1 justify-content-center mt-auto">
                  <span className="badge bg-light text-dark border small">Next.js 16.4.6</span>
                  <span className="badge bg-light text-dark border small">React 19 Hooks</span>
                  <span className="badge bg-light text-dark border small">Diseño UI/UX</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección de Misión y Eficiencia Energética */}
        <section className="mt-5 p-4 p-md-5 rounded-4 bg-white shadow-sm border">
          <div className="row g-4 align-items-center">
            <div className="col-md-6 border-end-md">
              <h3 className="h4 fw-bold text-success mb-3">🌱 Propósito del Proyecto</h3>
              <p className="text-secondary mb-0">
                Frente al encarecimiento de la energía causado por las sequías de 2026 en Colombia, Voltaica busca
                transformar la adquisición de electrodomésticos en una decisión inteligente de inversión y ahorro,
                garantizando que cada usuario conozca en tiempo real cuántos kilovatios y pesos ahorrará mensualmente.
              </p>
            </div>
            <div className="col-md-6">
              <h3 className="h4 fw-bold text-primary mb-3">⚡ Estándar de Eficiencia</h3>
              <p className="text-secondary mb-0">
                Todos los equipos catalogados cuentan con certificación de bajo consumo (etiqueta RETIQ A / tecnología
                Inverter y solar fotovoltaica), permitiendo amortizar la inversión en periodos breves frente a las tarifas
                oficiales del Mercado de Energía Mayorista (MEM).
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1 fw-bold">Voltaica &copy; 2026 - Soluciones Energéticas Inteligentes</p>
          <p className="small text-muted mb-0">
            Evidencia de Aprendizaje EA3 | Alexandra Gómez & Manuela Montes | IU Digital de Antioquia
          </p>
        </div>
      </footer>
    </>
  );
}
