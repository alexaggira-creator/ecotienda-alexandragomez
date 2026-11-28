'use client';

import { useState } from 'react';
import Encabezado from '../../components/Encabezado';

export default function PaginaContacto() {
  const [enviado, setEnviado] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    categoria: '',
    mensaje: ''
  });

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
    setFormData({
      nombre: '',
      correo: '',
      telefono: '',
      categoria: '',
      mensaje: ''
    });
  };

  return (
    <>
      <Encabezado paginaActiva="contacto" />

      <main className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 p-4 p-md-5 rounded-4 bg-white">
              <div className="text-center mb-4">
                <span className="badge bg-warning text-dark px-3 py-2 fw-bold mb-2 text-uppercase">
                  ASESORÍA ENERGÉTICA
                </span>
                <h1 className="h3 fw-bold">Solicita tu Diagnóstico Energético</h1>
                <p className="text-muted small">
                  Cuéntanos sobre tus hábitos de consumo o tu última factura. Te ayudaremos a seleccionar el equipo óptimo
                  para mitigar el impacto de El Niño 2026.
                </p>
              </div>

              {enviado && (
                <div className="alert alert-success rounded-3 mb-4" role="alert">
                  ¡Gracias por contactarnos! Tu solicitud de diagnóstico ha sido registrada con éxito. Alexandra Gómez y
                  el equipo de soporte se comunicarán contigo a la mayor brevedad.
                </div>
              )}

              <form onSubmit={manejarEnvio}>
                <div className="mb-3">
                  <label htmlFor="campo-nombre" className="form-label fw-bold small">
                    1. Nombre y Apellidos completos:
                  </label>
                  <input
                    type="text"
                    className="form-control py-2"
                    id="campo-nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Ej. Mariana Restrepo"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="campo-correo" className="form-label fw-bold small">
                    2. Correo electrónico:
                  </label>
                  <input
                    type="email"
                    className="form-control py-2"
                    id="campo-correo"
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                    placeholder="ejemplo@correo.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="campo-telefono" className="form-label fw-bold small">
                    3. Teléfono de contacto / WhatsApp:
                  </label>
                  <input
                    type="tel"
                    className="form-control py-2"
                    id="campo-telefono"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="Ej. 312 000 0000"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="campo-categoria" className="form-label fw-bold small">
                    4. Tipo de equipo o solución de interés:
                  </label>
                  <select
                    className="form-select py-2"
                    id="campo-categoria"
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    required
                  >
                    <option value="" disabled>Selecciona una opción...</option>
                    <option value="climatizacion">Climatización Inverter (Aires / Ventiladores)</option>
                    <option value="refrigeracion">Refrigeración No Frost Inverter A+++</option>
                    <option value="solar">Sistemas Solares y Autoconsumo</option>
                    <option value="lavado">Lavado Eficiente / Bajo Consumo</option>
                    <option value="diagnostico">Diagnóstico integral para todo el hogar o empresa</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="campo-mensaje" className="form-label fw-bold small">
                    5. Mensaje detallado o valor promedio de tu factura mensual:
                  </label>
                  <textarea
                    className="form-control"
                    id="campo-mensaje"
                    rows="4"
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    placeholder="Ejemplo: Mi última factura llegó por $380.000 COP y deseo reemplazar mi aire de 12000 BTU convencional..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-3 fw-bold fs-5 shadow-sm">
                  Enviar Solicitud de Diagnóstico
                </button>
              </form>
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
