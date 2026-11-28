import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const carpetaDatos = path.resolve(__dirname, '../datos');
if (!fs.existsSync(carpetaDatos)) {
  fs.mkdirSync(carpetaDatos, { recursive: true });
}

const rutaBD = path.resolve(carpetaDatos, 'tienda.db');

// Si existe la base previa, la eliminamos para reconstruir limpia
if (fs.existsSync(rutaBD)) {
  try {
    fs.unlinkSync(rutaBD);
    console.log('🗑️ Base de datos anterior eliminada para creación limpia.');
  } catch (e) {
    console.log('Aviso al limpiar BD:', e.message);
  }
}

const db = new DatabaseSync(rutaBD);
db.exec('PRAGMA foreign_keys = ON;');

console.log('⚡ Creando tablas en SQLite (node:sqlite)...');

// 1. Tabla productos
db.exec(`
  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    categoria TEXT NOT NULL,
    precio REAL NOT NULL,
    potenciaVieja REAL NOT NULL,
    potenciaNueva REAL NOT NULL,
    horasDia REAL NOT NULL,
    imagen TEXT NOT NULL,
    descripcion TEXT NOT NULL
  );
`);

// 2. Tabla pedidos
db.exec(`
  CREATE TABLE IF NOT EXISTS pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL,
    email TEXT,
    fecha TEXT NOT NULL,
    total REAL NOT NULL,
    items_json TEXT NOT NULL
  );
`);

console.log('📦 Sembrando 10 productos de Voltaica...');

const productosIniciales = [
  {
    nombre: "Refrigerador Inverter No Frost 400L",
    categoria: "refrigeracion",
    precio: 2450000,
    potenciaVieja: 350,
    potenciaNueva: 110,
    horasDia: 24,
    imagen: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=600&q=80",
    descripcion: "Compresor Digital Inverter con 60% de reducción en consumo constante."
  },
  {
    nombre: "Aire Acondicionado Inverter 12000 BTU",
    categoria: "climatizacion",
    precio: 1890000,
    potenciaVieja: 1400,
    potenciaNueva: 550,
    horasDia: 8,
    imagen: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
    descripcion: "Gas ecológico R32 y tecnología Smart Inverter para olas de calor."
  },
  {
    nombre: "Lavadora Carga Frontal EcoBubble 18kg",
    categoria: "lavado",
    precio: 2199000,
    potenciaVieja: 800,
    potenciaNueva: 320,
    horasDia: 3,
    imagen: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
    descripcion: "Ciclos de agua fría con alta penetración y motor de tracción directa."
  },
  {
    nombre: "Panel Solar Monocristalino 550W Tier 1",
    categoria: "solar",
    precio: 780000,
    potenciaVieja: 550,
    potenciaNueva: 0,
    horasDia: 5,
    imagen: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80",
    descripcion: "Células PERC de alta eficiencia incluso en días de alta radiación solar."
  },
  {
    nombre: "Microinversor Solar Interconectado 800W",
    categoria: "solar",
    precio: 950000,
    potenciaVieja: 800,
    potenciaNueva: 50,
    horasDia: 6,
    imagen: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=600&q=80",
    descripcion: "Convierte corriente directa en alterna para autoconsumo residencial."
  },
  {
    nombre: "Ventilador de Techo DC Ultrasilencioso",
    categoria: "climatizacion",
    precio: 360000,
    potenciaVieja: 85,
    potenciaNueva: 28,
    horasDia: 10,
    imagen: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80",
    descripcion: "Motor de corriente directa DC, 6 velocidades y consumo ultra bajo."
  },
  {
    nombre: "Calentador de Agua Solar 150L Presurizado",
    categoria: "solar",
    precio: 2100000,
    potenciaVieja: 2200,
    potenciaNueva: 0,
    horasDia: 2,
    imagen: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    descripcion: "Tubos de vacío de alta absorción, agua caliente sin gastar electricidad."
  },
  {
    nombre: "Nevera Compacta para Estudio 210L",
    categoria: "refrigeracion",
    precio: 1350000,
    potenciaVieja: 220,
    potenciaNueva: 75,
    horasDia: 24,
    imagen: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80",
    descripcion: "Ideal para monoambientes y oficinas, sello de eficiencia energética RETIQ A."
  },
  {
    nombre: "Aire Acondicionado Portátil Dual Eco 9000 BTU",
    categoria: "climatizacion",
    precio: 1450000,
    potenciaVieja: 1200,
    potenciaNueva: 620,
    horasDia: 6,
    imagen: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80",
    descripcion: "Movilidad total con temporizador inteligente para evitar picos tarifarios."
  },
  {
    nombre: "Lavavajillas Compacto 8 Servicios A+++",
    categoria: "lavado",
    precio: 1680000,
    potenciaVieja: 1800,
    potenciaNueva: 700,
    horasDia: 1.5,
    imagen: "https://images.unsplash.com/photo-1585837575652-267c041d77d4?auto=format&fit=crop&w=600&q=80",
    descripcion: "Optimiza consumo de agua y energía frente a lavado manual o tradicional."
  }
];

const insertStmt = db.prepare(`
  INSERT INTO productos (nombre, categoria, precio, potenciaVieja, potenciaNueva, horasDia, imagen, descripcion)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const p of productosIniciales) {
  insertStmt.run(
    p.nombre,
    p.categoria,
    p.precio,
    p.potenciaVieja,
    p.potenciaNueva,
    p.horasDia,
    p.imagen,
    p.descripcion
  );
}

// Sembrar un pedido de prueba
const insertPedido = db.prepare(`
  INSERT INTO pedidos (cliente, email, fecha, total, items_json)
  VALUES (?, ?, ?, ?, ?)
`);

insertPedido.run(
  "Alexandra Gomez",
  "alexandra.gomez@gmail.com",
  new Date().toISOString(),
  2450000,
  JSON.stringify([
    { id: 1, nombre: "Refrigerador Inverter No Frost 400L", cantidad: 1, precio: 2450000 }
  ])
);

console.log('✅ Base de datos api/datos/tienda.db creada y poblada exitosamente.');
db.close();
