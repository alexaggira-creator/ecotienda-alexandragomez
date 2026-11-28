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
          <h1 className="display-6 fw-bold">Sobre Mí y el Equipo del Proyecto</h1>
          <p className="text-muted col-lg-8 mx-auto">
            Plataforma diseñada y construida por <strong>Alexandra Gómez</strong>, con arquitectura por capas,
            backend en Express + SQLite y frontend en Next.js / React.
          </p>
        </div>

        {/* Tarjeta del Integrante (Alexandra Gómez) con rol y aportes */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card card-perfil shadow-lg border-0 p-4 p-md-5">
              <div className="d-flex flex-column flex-md-row align-items-center gap-4 text-center text-md-start">
                <div className="avatar-circular bg-gradient-success text-white d-flex align-items-center justify-content-center flex-shrink-0">
                  AG
                </div>
                <div>
                  <span className="badge bg-primary px-3 py-1 mb-2">Desarrolladora Fullstack & Creadora</span>
                  <h2 className="h3 fw-bold mb-1 text-dark">Alexandra Gómez</h2>
                  <p className="text-success fw-semibold mb-2">Responsable General de la Arquitectura EA3</p>
                  <p className="text-secondary small mb-3">
                    Diseñó, programó y documentó la totalidad de la solución: estructuración de la API REST por capas
                    (rutas, servicios y repositorio) con persistencia en SQLite (`node:sqlite`), frontend interactivo con
                    React y Next.js 16.4.3 (exportación estática), componentes modulares con props desestructuradas y
                    cero vulnerabilidades de seguridad auditadas con <code>npm audit</code>.
                  </p>
                  <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start">
                    <span className="badge bg-light text-dark border">Node.js 22 & Express</span>
                    <span className="badge bg-light text-dark border">SQLite (node:sqlite)</span>
                    <span className="badge bg-light text-dark border">Next.js 16.4.3 & React 19</span>
                    <span className="badge bg-light text-dark border">API REST por Capas</span>
                  </div>
                </div>
              </div>

              <hr className="my-4" />

              <h3 className="h5 fw-bold mb-3 text-dark">Aportes y Responsabilidades Desarrolladas:</h3>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="p-3 bg-light rounded-3 h-100 border">
                    <h4 className="h6 fw-bold text-success mb-1">🗄️ Backend por Capas</h4>
                    <p className="small text-muted mb-0">
                      Rutas Express (HTTP + códigos 200/201/400/404), servicios con lógica de negocio y repositorios SQL
                      puros hacia SQLite.
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 bg-light rounded-3 h-100 border">
                    <h4 className="h6 fw-bold text-primary mb-1">⚛️ Frontend React / Next.js</h4>
                    <p className="small text-muted mb-0">
                      Componentes reutilizables (Encabezado, TarjetaProducto, Filtros, Carrito), estado reactivo con
                      useState y fetch con useEffect.
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 bg-light rounded-3 h-100 border">
                    <h4 className="h6 fw-bold text-warning-emphasis mb-1">🔒 Seguridad & Auditoría</h4>
                    <p className="small text-muted mb-0">
                      Fijación de versiones seguras de Next.js (16.4.3) y Express (5.x), logrando 0 vulnerabilidades
                      altas o críticas con npm audit.
                    </p>
                  </div>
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
            Evidencia de Aprendizaje EA3 | Alexandra Gómez
          </p>
        </div>
      </footer>
    </>
  );
}
