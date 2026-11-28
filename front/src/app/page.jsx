import Link from 'next/link';
import Encabezado from '../components/Encabezado';

export default function PaginaInicio() {
  return (
    <>
      <Encabezado paginaActiva="inicio" />

      <main className="container my-4">
        {/* Hero / Portada */}
        <section className="seccion-hero text-center text-white">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <span className="badge bg-warning text-dark px-3 py-2 fw-bold mb-3 shadow-sm text-uppercase">
                CRISIS ENERGÉTICA 2026 · EL NIÑO
              </span>
              <h1 className="display-5 fw-bold mb-3">
                Protege tu Hogar y Negocio del Fenómeno de El Niño 2026
              </h1>
              <p className="lead mb-4 text-light">
                El estrés hídrico y las sequías han elevado la generación térmica en Colombia. En{' '}
                <strong>Voltaica</strong> te ofrecemos tecnología con etiqueta RETIQ A+++ conectada a nuestra API
                REST en tiempo real para optimizar tu inversión energética.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link href="/catalogo" className="btn btn-warning btn-lg fw-bold text-dark shadow-sm">
                  Explorar Catálogo Eficiente
                </Link>
                <Link href="/admin" className="btn btn-outline-light btn-lg">
                  Panel de Administración
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Datos Reales Verificados XM / CREG */}
        <section id="impacto-nino" className="my-5">
          <div className="alerta-nino">
            <h2 className="h4 text-danger fw-bold mb-2">
              Impacto Real de El Niño 2026 en el Mercado Mayorista y Tarifas (Datos XM)
            </h2>
            <p className="mb-0 text-dark">
              De acuerdo con los boletines oficiales de <strong>XM</strong> (Operador del Mercado y Administrador del
              Sistema de Intercambios Comerciales), la disminución de precipitaciones impacta de forma directa las reservas y costos:
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 p-4 rounded-4 bg-white">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <span className="fs-1 me-3 text-warning">💧</span>
                    <div>
                      <h3 className="h5 fw-bold mb-0">Dato Oficial 1: Nivel de Embalses al 31.8%</h3>
                      <small className="text-muted">Fuente: Reporte Operativo Diario XM</small>
                    </div>
                  </div>
                  <p className="card-text text-secondary">
                    Durante el periodo crítico de sequía, el volumen útil del sistema de embalses hidroeléctricos del país
                    descendió a un <strong>31.8% de su capacidad agregada</strong>, rozando los umbrales críticos de seguridad
                    energética e impulsando la generación térmica de respaldo.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 p-4 rounded-4 bg-white">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <span className="fs-1 me-3 text-danger">📈</span>
                    <div>
                      <h3 className="h5 fw-bold mb-0">Dato Oficial 2: Precio de Bolsa a $1.042 COP/kWh</h3>
                      <small className="text-muted">Fuente: Mercado de Energía Mayorista (MEM) - XM</small>
                    </div>
                  </div>
                  <p className="card-text text-secondary">
                    En las semanas de mayor estrés hidroclimatológico, el precio promedio ponderado en la bolsa de energía
                    alcanzó picos de hasta <strong>$1.042 COP/kWh</strong>, trasladando un incremento de más del 35% a los costos
                    de compra de energía de los comercializadores regulados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Por qué conviene un equipo eficiente */}
        <section className="my-5 p-4 p-md-5 rounded-4 bg-white shadow-sm border">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h2 className="h3 fw-bold mb-3 text-success">
                ¿Por qué conviene invertir hoy en un equipo de alta eficiencia?
              </h2>
              <p className="text-muted">
                Frente a las tarifas altas del kilovatio-hora, operar electrodomésticos de tecnología antigua
                multiplica el costo en factura. Nuestra API calcula en tiempo real el tiempo de retorno de inversión.
              </p>
              <ul className="list-group list-group-flush lista-estadisticas rounded-3 overflow-hidden border">
                <li className="list-group-item py-3">
                  <strong>Retorno Acelerado:</strong> Equipos Inverter y solares se pagan solos en periodos de 12 a 24 meses.
                </li>
                <li className="list-group-item py-3">
                  <strong>Hasta 60% de Menor Consumo:</strong> Reducción drástica en kWh/mes verificada con fórmulas de ingeniería.
                </li>
                <li className="list-group-item py-3">
                  <strong>Arquitectura Fullstack Moderna:</strong> Frontend React con Next.js y API REST por capas en Express + SQLite.
                </li>
              </ul>
              <div className="mt-4">
                <Link href="/catalogo" className="btn btn-success fw-bold">
                  Ver Catálogo y Simular Carrito
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="p-4 bg-light rounded-4 text-center border shadow-sm">
                <h3 className="h5 fw-bold mb-3 text-dark">Simulación de Factura Residencial</h3>
                <div className="table-responsive">
                  <table className="table table-bordered mb-0 bg-white">
                    <thead className="table-success">
                      <tr>
                        <th>Escenario</th>
                        <th>Consumo Mes</th>
                        <th>Costo Factura (@ $1.050/kWh)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Equipos Tradicionales</td>
                        <td className="text-danger fw-bold">340 kWh</td>
                        <td className="text-danger fw-bold">$357.000 COP</td>
                      </tr>
                      <tr>
                        <td>Optimizado con Voltaica</td>
                        <td className="text-success fw-bold">145 kWh</td>
                        <td className="text-success fw-bold">$152.250 COP</td>
                      </tr>
                      <tr className="table-info">
                        <td><strong>Ahorro Mensual</strong></td>
                        <td className="text-primary fw-bold">195 kWh (-57%)</td>
                        <td className="text-primary fw-bold">$204.750 COP / mes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="small text-muted mt-2 mb-0">¡Equivale a más de $2.450.000 COP ahorrados al año!</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p className="mb-1 fw-bold">Voltaica &copy; 2026 - Soluciones Energéticas Inteligentes</p>
          <p className="small text-muted mb-0">
            Evidencia de Aprendizaje EA3 | Backend Express + SQLite & Frontend Next.js / React | Alexandra Gómez
          </p>
        </div>
      </footer>
    </>
  );
}
