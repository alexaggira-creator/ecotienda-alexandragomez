import { obtenerBD } from './conexion.js';

export const RepositorioPedidos = {
  listar() {
    const db = obtenerBD();
    const stmt = db.prepare('SELECT * FROM pedidos ORDER BY id DESC');
    const filas = stmt.all();
    return filas.map(f => ({
      ...f,
      items: JSON.parse(f.items_json || '[]')
    }));
  },

  obtenerPorId(id) {
    const db = obtenerBD();
    const stmt = db.prepare('SELECT * FROM pedidos WHERE id = ?');
    const fila = stmt.get(id);
    if (!fila) return null;
    return {
      ...fila,
      items: JSON.parse(fila.items_json || '[]')
    };
  },

  crear({ cliente, email, total, items }) {
    const db = obtenerBD();
    const fecha = new Date().toISOString();
    const items_json = JSON.stringify(items || []);

    const stmt = db.prepare(`
      INSERT INTO pedidos (cliente, email, fecha, total, items_json)
      VALUES (?, ?, ?, ?, ?)
    `);
    const res = stmt.run(cliente, email || '', fecha, total, items_json);
    return this.obtenerPorId(res.lastInsertRowid);
  }
};
