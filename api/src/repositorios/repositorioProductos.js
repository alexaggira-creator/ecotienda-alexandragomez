import { obtenerBD } from './conexion.js';

export const RepositorioProductos = {
  listar(categoria = null) {
    const db = obtenerBD();
    if (categoria && categoria !== 'todas') {
      const stmt = db.prepare('SELECT * FROM productos WHERE categoria = ? ORDER BY id DESC');
      return stmt.all(categoria);
    }
    const stmt = db.prepare('SELECT * FROM productos ORDER BY id DESC');
    return stmt.all();
  },

  obtenerPorId(id) {
    const db = obtenerBD();
    const stmt = db.prepare('SELECT * FROM productos WHERE id = ?');
    return stmt.get(id) || null;
  },

  crear(datos) {
    const db = obtenerBD();
    const stmt = db.prepare(`
      INSERT INTO productos (nombre, categoria, precio, potenciaVieja, potenciaNueva, horasDia, imagen, descripcion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const resultado = stmt.run(
      datos.nombre,
      datos.categoria,
      datos.precio,
      datos.potenciaVieja,
      datos.potenciaNueva,
      datos.horasDia,
      datos.imagen,
      datos.descripcion
    );
    return this.obtenerPorId(resultado.lastInsertRowid);
  },

  actualizar(id, datos) {
    const db = obtenerBD();
    const actual = this.obtenerPorId(id);
    if (!actual) return null;

    const nombre = datos.nombre !== undefined ? datos.nombre : actual.nombre;
    const categoria = datos.categoria !== undefined ? datos.categoria : actual.categoria;
    const precio = datos.precio !== undefined ? datos.precio : actual.precio;
    const potenciaVieja = datos.potenciaVieja !== undefined ? datos.potenciaVieja : actual.potenciaVieja;
    const potenciaNueva = datos.potenciaNueva !== undefined ? datos.potenciaNueva : actual.potenciaNueva;
    const horasDia = datos.horasDia !== undefined ? datos.horasDia : actual.horasDia;
    const imagen = datos.imagen !== undefined ? datos.imagen : actual.imagen;
    const descripcion = datos.descripcion !== undefined ? datos.descripcion : actual.descripcion;

    const stmt = db.prepare(`
      UPDATE productos
      SET nombre = ?, categoria = ?, precio = ?, potenciaVieja = ?, potenciaNueva = ?, horasDia = ?, imagen = ?, descripcion = ?
      WHERE id = ?
    `);
    stmt.run(nombre, categoria, precio, potenciaVieja, potenciaNueva, horasDia, imagen, descripcion, id);
    return this.obtenerPorId(id);
  },

  eliminar(id) {
    const db = obtenerBD();
    const actual = this.obtenerPorId(id);
    if (!actual) return false;
    const stmt = db.prepare('DELETE FROM productos WHERE id = ?');
    stmt.run(id);
    return true;
  }
};
