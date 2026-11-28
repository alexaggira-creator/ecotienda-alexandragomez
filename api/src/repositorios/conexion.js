import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta al archivo de base de datos local SQLite (api/datos/tienda.db)
export const rutaBD = path.resolve(__dirname, '../../datos/tienda.db');

let conexion = null;

export function obtenerBD() {
  if (!conexion) {
    conexion = new DatabaseSync(rutaBD);
    conexion.exec('PRAGMA foreign_keys = ON;');
  }
  return conexion;
}
