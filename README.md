# Voltaica · EcoTienda con API Express + SQLite y Frontend Next.js / React (EA3)

**Estudiante:** Alexandra Gómez  
**Proyecto:** Voltaica (Soluciones Energéticas Inteligentes frente al Fenómeno de El Niño 2026)  
**Evidencia de Aprendizaje:** EA3 - EcoTienda con API y React  

---

## 1. Descripción General del Proyecto

Voltaica ha evolucionado de un sitio web estático a una **aplicación web desacoplada en dos partes dentro del mismo repositorio**:
1. **`api/` (Backend):** Servidor monolítico en **Node.js (v22+) y Express**, estructurado rigurosamente en tres capas (Rutas, Servicios y Repositorios), persistiendo datos en un archivo local SQLite (`api/datos/tienda.db`) mediante el módulo nativo `node:sqlite`.
2. **`front/` (Frontend):** Aplicación construida en **Next.js (16.4.6) y React (19.0.0)** configurada con exportación estática (`output: "export"`), componentes modulares con desestructuración de props, consumo reactivo con `useState`, `useEffect` y `fetch`, y diseño responsivo adaptado de la identidad visual de Voltaica.

---

## 2. Instrucciones de Instalación y Ejecución Paso a Paso

> **Requisito previo:** Tener instalado **Node.js 22 o superior** y **npm** en tu computador. No se requiere Docker.

### Paso 1: Configurar y Ejecutar el Backend (`api/`)

Abre una primera terminal en la raíz del proyecto y ejecuta:

```bash
# 1. Ingresar a la carpeta de la API
cd api

# 2. Instalar dependencias
npm install

# 3. Crear la base de datos local SQLite y sembrar los productos iniciales
npm run crear-bd

# 4. Iniciar el servidor backend
npm start
```

* El servidor quedará escuchando en: `http://localhost:3001`
* Puedes verificar el estado en: `http://localhost:3001/api/estado` o listar productos en `http://localhost:3001/api/productos`.

---

### Paso 2: Configurar y Ejecutar el Frontend (`front/`)

Abre una segunda terminal en la raíz del proyecto y ejecuta:

```bash
# 1. Ingresar a la carpeta del frontend
cd front

# 2. Instalar dependencias (con Next.js 16.4.6 exacta)
npm install

# 3. Modo desarrollo (para interactuar y probar en vivo):
npm run dev
```

* Abre tu navegador en: **`http://localhost:3000`**
* Rutas disponibles:
  - `/`: Portada con datos reales de XM / CREG sobre El Niño 2026 y justificación energética.
  - `/catalogo`: Catálogo interactivo con filtros, buscador reactivo y carrito de compras conectado a la API.
  - `/admin`: Panel de administración para crear productos (`POST /api/productos`), eliminar productos (`DELETE /api/productos/:id`) y ver pedidos registrados.
  - `/nosotros`: Información sobre la desarrolladora (Alexandra Gómez), roles y aportes.
  - `/contacto`: Formulario de asesoría y diagnóstico energético.

#### Exportación Estática de Producción:
```bash
cd front
npm run build
```
Genera la carpeta `front/out/` con archivos HTML, CSS y JS listos para publicar sin servidor de Next.js.

---

## 3. Arquitectura del Backend por Capas (`api/`)

La API sigue el patrón de separación de responsabilidades en tres capas independientes:

```
[ Petición HTTP ] 
       │
       ▼
┌────────────────────────────────────────────────────────┐
│ 1. Capa de Rutas (api/src/rutas/)                      │
│    - rutasProductos.js | rutasPedidos.js               │
│    - Recibe peticiones HTTP, parsea JSON y devuelve    │
│      códigos de estado (200, 201, 400, 404).           │
└──────────────────────┬─────────────────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────────────────┐
│ 2. Capa de Servicios (api/src/servicios/)              │
│    - servicioProductos.js | servicioPedidos.js         │
│    - Reglas de negocio: cálculo de ahorro mensual      │
│      (kWh/mes y $ COP), meses de amortización,         │
│      validación de campos y datos requeridos.          │
└──────────────────────┬─────────────────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────────────────┐
│ 3. Capa de Repositorio (api/src/repositorios/)         │
│    - repositorioProductos.js | repositorioPedidos.js   │
│    - conexion.js (DatabaseSync de node:sqlite)         │
│    - ÚNICA capa que ejecuta consultas SQL preparadas.  │
└──────────────────────┬─────────────────────────────────┘
                       │
                       ▼
        [ api/datos/tienda.db (SQLite) ]
```

---

## 4. Tabla de Endpoints de la API REST

| Método | Ruta | Descripción | Código Éxito | Código Error | Ejemplo Request / Response |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **GET** | `/api/productos` | Lista todos los productos (soporta `?categoria=solar`) | `200 OK` | `500` | Devuelve `[{ id: 1, nombre: "...", ahorroKWhMes: 60, ... }]` |
| **GET** | `/api/productos/:id` | Obtiene un producto por su identificador | `200 OK` | `404 Not Found` | Devuelve el objeto del producto o `{ error: "No encontrado" }` |
| **POST** | `/api/productos` | Crea un producto validando datos | `201 Created` | `400 Bad Request` | Recibe JSON del producto; devuelve producto creado con su ID |
| **PUT** | `/api/productos/:id` | Modifica datos de un producto | `200 OK` | `400 / 404` | Recibe campos a modificar; devuelve producto actualizado |
| **DELETE**| `/api/productos/:id` | Elimina un producto por su ID | `200 OK` | `404 Not Found` | Devuelve `{ mensaje: "Producto eliminado correctamente" }` |
| **POST** | `/api/pedidos` | Guarda un pedido con los items del carrito | `201 Created` | `400 Bad Request` | Recibe `{ cliente, email, items: [{ id, cantidad }] }` |
| **GET** | `/api/pedidos` | Lista los pedidos registrados | `200 OK` | `500` | Devuelve arreglo de pedidos con totales y fecha ISO |

---

## 5. Auditoría de Seguridad y Cero Vulnerabilidades (`npm audit`)

En cumplimiento estricto del Requisito 5:
* **En `api/`:** Se configuró **Express 5.3.0 y Cors 2.8.5**, eliminando dependencias con advertencias de `body-parser` y `path-to-regexp`. Resultado: **0 vulnerabilidades**.
* **En `front/`:** Se fijó la versión exacta **Next.js 16.4.6 y React 19.0.0** (sin `^` ni `~`), corrigiendo todas las vulnerabilidades críticas y moderadas publicadas en octubre de 2026 sobre componentes con `use cache` y streaming. Resultado: **0 vulnerabilidades**.

Comando de verificación:
```bash
cd api && npm audit
cd ../front && npm audit
```

---

## 6. Pruebas de la API

Se incluye el archivo **`api/pruebas.http`** compatible con la extensión **REST Client** o **Thunder Client** de VS Code para probar cada endpoint con un solo clic, incluyendo casos exitosos y casos de error (`400` por campos inválidos y `404` por producto no existente).
