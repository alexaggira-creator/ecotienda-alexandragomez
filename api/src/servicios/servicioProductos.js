import { RepositorioProductos } from '../repositorios/repositorioProductos.js';

// Tarifa promedio de energía en Colombia durante El Niño (aprox. $1.050 COP por kWh)
const PRECIO_KWH_COLOMBIA = 1050;

export const ServicioProductos = {
  // Función de negocio 1: Ahorro mensual en kWh
  calcularAhorroKWhMes(potenciaVieja, potenciaNueva, horasDia) {
    const diff = Math.max(0, Number(potenciaVieja) - Number(potenciaNueva));
    const consumoKWh = (diff * Number(horasDia) * 30) / 1000;
    return Math.round(consumoKWh * 10) / 10;
  },

  // Función de negocio 2: Ahorro mensual en pesos
  calcularAhorroDineroMes(ahorroKWh, precioKWh = PRECIO_KWH_COLOMBIA) {
    return Math.round(ahorroKWh * precioKWh);
  },

  // Función de negocio 3: Meses de retorno de inversión
  calcularMesesRetorno(precio, ahorroDineroMes) {
    if (!ahorroDineroMes || ahorroDineroMes <= 0) return 0;
    return Number((precio / ahorroDineroMes).toFixed(1));
  },

  // Enriquece el producto con los cálculos de eficiencia energética
  enriquecer(producto) {
    if (!producto) return null;
    const ahorroKWhMes = this.calcularAhorroKWhMes(producto.potenciaVieja, producto.potenciaNueva, producto.horasDia);
    const ahorroDineroMes = this.calcularAhorroDineroMes(ahorroKWhMes);
    const mesesRetorno = this.calcularMesesRetorno(producto.precio, ahorroDineroMes);

    return {
      ...producto,
      ahorroKWhMes,
      ahorroDineroMes,
      mesesRetorno
    };
  },

  listar(categoria) {
    const prods = RepositorioProductos.listar(categoria);
    return prods.map(p => this.enriquecer(p));
  },

  obtenerPorId(id) {
    const numId = Number(id);
    if (!numId || isNaN(numId)) return null;
    const prod = RepositorioProductos.obtenerPorId(numId);
    return prod ? this.enriquecer(prod) : null;
  },

  validarDatos(datos, esActualizacion = false) {
    const errores = [];

    if (!esActualizacion || datos.nombre !== undefined) {
      if (!datos.nombre || typeof datos.nombre !== 'string' || datos.nombre.trim().length < 3) {
        errores.push('El nombre debe tener al menos 3 caracteres.');
      }
    }

    if (!esActualizacion || datos.categoria !== undefined) {
      const categoriasValidas = ['climatizacion', 'refrigeracion', 'solar', 'lavado', 'iluminacion'];
      if (!datos.categoria || !categoriasValidas.includes(datos.categoria.toLowerCase())) {
        errores.push(`La categoría debe ser una de: ${categoriasValidas.join(', ')}.`);
      }
    }

    if (!esActualizacion || datos.precio !== undefined) {
      const precioNum = Number(datos.precio);
      if (isNaN(precioNum) || precioNum <= 0) {
        errores.push('El precio debe ser un número mayor a 0.');
      }
    }

    if (!esActualizacion || datos.potenciaVieja !== undefined) {
      const pv = Number(datos.potenciaVieja);
      if (isNaN(pv) || pv < 0) {
        errores.push('La potencia del equipo anterior debe ser un número igual o mayor a 0.');
      }
    }

    if (!esActualizacion || datos.potenciaNueva !== undefined) {
      const pn = Number(datos.potenciaNueva);
      if (isNaN(pn) || pn < 0) {
        errores.push('La potencia del equipo nuevo debe ser un número igual o mayor a 0.');
      }
    }

    if (!esActualizacion || datos.horasDia !== undefined) {
      const h = Number(datos.horasDia);
      if (isNaN(h) || h <= 0 || h > 24) {
        errores.push('Las horas de uso al día deben estar entre 1 y 24.');
      }
    }

    if (!esActualizacion || datos.imagen !== undefined) {
      if (!datos.imagen || typeof datos.imagen !== 'string' || !datos.imagen.startsWith('http')) {
        errores.push('La imagen debe ser una URL válida que comience con http/https.');
      }
    }

    if (!esActualizacion || datos.descripcion !== undefined) {
      if (!datos.descripcion || typeof datos.descripcion !== 'string' || datos.descripcion.trim().length < 5) {
        errores.push('La descripción debe tener al menos 5 caracteres.');
      }
    }

    return errores;
  },

  crear(datos) {
    const errores = this.validarDatos(datos, false);
    if (errores.length > 0) {
      const err = new Error(errores.join(' '));
      err.codigo = 400;
      err.detalles = errores;
      throw err;
    }

    const nuevo = RepositorioProductos.crear({
      nombre: datos.nombre.trim(),
      categoria: datos.categoria.toLowerCase().trim(),
      precio: Number(datos.precio),
      potenciaVieja: Number(datos.potenciaVieja),
      potenciaNueva: Number(datos.potenciaNueva),
      horasDia: Number(datos.horasDia),
      imagen: datos.imagen.trim(),
      descripcion: datos.descripcion.trim()
    });

    return this.enriquecer(nuevo);
  },

  actualizar(id, datos) {
    const numId = Number(id);
    if (!numId || isNaN(numId)) {
      const err = new Error('ID de producto inválido');
      err.codigo = 400;
      throw err;
    }

    const existente = RepositorioProductos.obtenerPorId(numId);
    if (!existente) {
      const err = new Error(`Producto con ID ${id} no encontrado.`);
      err.codigo = 404;
      throw err;
    }

    const errores = this.validarDatos(datos, true);
    if (errores.length > 0) {
      const err = new Error(errores.join(' '));
      err.codigo = 400;
      err.detalles = errores;
      throw err;
    }

    const actualizado = RepositorioProductos.actualizar(numId, datos);
    return this.enriquecer(actualizado);
  },

  eliminar(id) {
    const numId = Number(id);
    if (!numId || isNaN(numId)) {
      const err = new Error('ID de producto inválido');
      err.codigo = 400;
      throw err;
    }

    const borrado = RepositorioProductos.eliminar(numId);
    if (!borrado) {
      const err = new Error(`Producto con ID ${id} no encontrado.`);
      err.codigo = 404;
      throw err;
    }
    return { mensaje: `Producto ${id} eliminado correctamente.` };
  }
};
