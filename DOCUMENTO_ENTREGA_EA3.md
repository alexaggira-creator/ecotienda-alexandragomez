# DOCUMENTO TÉCNICO Y GUÍA DE SUSTENTACIÓN - EVIDENCIA EA3
## EcoTienda con API y React: Backend por Capas con Express y SQLite, y Frontend con Next.js
**Nombre del Proyecto:** Voltaica (Soluciones Energéticas Inteligentes)  
**Institución:** IU Digital de Antioquia  
**Repositorio GitHub:** `https://github.com/alexaggira-creator/ecotienda-alexandragomez.git`  
**Etiqueta de Entrega:** `ea3`  

---

## 1. Integrantes del Equipo y Roles Desarrollados

| Integrante | Usuario GitHub | Correo Institucional | Rol Principal | Aportes y Responsabilidades Desarrolladas |
| :--- | :--- | :--- | :--- | :--- |
| **Alexandra Gómez** | [`@alexaggira-creator`](https://github.com/alexaggira-creator) | `alexandra.gomez@est.iudigital.edu.co` | **Líder Backend & Arquitectura de Datos** | Diseño e implementación de la arquitectura monolítica por capas de la API REST (`api/src/rutas/`, `servicios/`, `repositorios/`), conexión y consultas SQL preparadas con el módulo nativo `node:sqlite`, script de inicialización `npm run crear-bd` con 10 productos sembrados, endpoints CRUD de productos y pedidos, y auditoría de dependencias con 0 vulnerabilidades. |
| **Manuela Montes** | [`@angiemontes-cell`](https://github.com/angiemontes-cell) | `angie.montes@est.iudigital.edu.co` | **Líder Frontend & Componentes React** | Creación de componentes modulares con desestructuración de props (`Encabezado`, `TarjetaProducto`, `Filtros`, `Carrito`), desarrollo del módulo cliente HTTP `front/src/lib/api.js` con fetch asíncrono, gestión de estados reactivos con `useState` y efectos con `useEffect`, y configuración de la exportación estática en Next.js 16.4.6 (`output: 'export'`). |

---

## 2. Diagrama de Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          FRONTEND (Next.js 16.4.6 / React 19)               │
│                                                                             │
│  [ Páginas: / (Inicio), /catalogo (Tienda), /admin (CRUD), /nosotros ]      │
│                                │                                            │
│                                ▼                                            │
│  [ Componentes React: Encabezado, TarjetaProducto, Filtros, Carrito ]       │
│                                │ (props desestructuradas / useState)        │
│                                ▼                                            │
│  [ Módulo Cliente HTTP: lib/api.js (fetch / async-await) ]                  │
└────────────────────────────────┬────────────────────────────────────────────┘
                                 │
                   Petición HTTP │ Respuesta JSON
                   (JSON Body)   │ (200, 201, 400, 404)
                                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          BACKEND API REST (Node.js 22 / Express)            │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ 1. CAPA DE RUTAS (api/src/rutas/)                                     │  │
│  │    rutasProductos.js | rutasPedidos.js                                │  │
│  │    • Recibe GET, POST, PUT, DELETE                                    │  │
│  │    • Retorna códigos HTTP apropiados                                  │  │
│  └───────────────────────────────────┬───────────────────────────────────┘  │
│                                      │ (llama al servicio)                  │
│                                      ▼                                      │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ 2. CAPA DE SERVICIOS (api/src/servicios/)                             │  │
│  │    servicioProductos.js | servicioPedidos.js                          │  │
│  │    • Reglas de negocio: ahorro kWh/mes, ahorro $ COP, meses retorno   │  │
│  │    • Validación de campos requeridos (errores 400)                    │  │
│  └───────────────────────────────────┬───────────────────────────────────┘  │
│                                      │ (llama al repositorio)               │
│                                      ▼                                      │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ 3. CAPA DE REPOSITORIO (api/src/repositorios/)                        │  │
│  │    repositorioProductos.js | repositorioPedidos.js | conexion.js      │  │
│  │    • Consultas SQL preparadas (prepare/run/all/get)                   │  │
│  │    • Única capa con acceso a base de datos                            │  │
│  └───────────────────────────────────┬───────────────────────────────────┘  │
└──────────────────────────────────────┼──────────────────────────────────────┘
                                       │
                                       ▼ Consultas SQL
                      ┌───────────────────────────────────┐
                      │    BASE DE DATOS LOCAL SQLITE     │
                      │       api/datos/tienda.db         │
                      │  Tablas: productos y pedidos      │
                      └───────────────────────────────────┘
```

---

## 3. Tabla de Endpoints de la API REST

| Método | Ruta | Descripción | JSON Request (Entrada) | JSON Response (Salida) | Código HTTP |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **GET** | `/api/productos` | Lista los productos (filtro opcional `?categoria=`) | *(Ninguno)* | `[ { "id": 1, "nombre": "Refrigerador Inverter", "precio": 2450000, "ahorroKWhMes": 72, "ahorroDineroMes": 75600, ... } ]` | `200 OK` |
| **GET** | `/api/productos/:id` | Obtiene un producto por ID | *(Ninguno)* | `{ "id": 1, "nombre": "...", ... }` o `{ "error": "Producto con ID 999 no encontrado." }` | `200` / `404` |
| **POST** | `/api/productos` | Crea un producto validando datos | `{ "nombre": "Batería Solar", "categoria": "solar", "precio": 4500000, "potenciaVieja": 0, "potenciaNueva": 0, "horasDia": 8, "imagen": "http...", "descripcion": "..." }` | Objeto del producto creado con su nuevo `id` generado por SQLite | `201` (creado) / `400` (inválido) |
| **PUT** | `/api/productos/:id` | Modifica un producto existente | `{ "precio": 4200000, "descripcion": "Nueva descripción" }` | Objeto del producto con los datos actualizados y recalculo de ahorro | `200` / `400` / `404` |
| **DELETE**| `/api/productos/:id` | Borra un producto por su ID | *(Ninguno)* | `{ "mensaje": "Producto 5 eliminado correctamente." }` | `200` / `404` |
| **POST** | `/api/pedidos` | Guarda un pedido con los productos del carrito | `{ "cliente": "Alexandra Gomez", "email": "alexandra.gomez@est.iudigital.edu.co", "items": [{ "id": 1, "cantidad": 2 }] }` | `{ "id": 1, "cliente": "Alexandra Gomez", "fecha": "2026-11-28...", "total": 4900000, "items": [...] }` | `201` / `400` |
| **GET** | `/api/pedidos` | Lista todos los pedidos registrados | *(Ninguno)* | `[ { "id": 1, "cliente": "Alexandra Gomez", "total": 4900000, ... } ]` | `200 OK` |

---

## 4. Tabla de Conceptos Técnicos Utilizados

| Concepto Técnico | Archivo Donde se Usa | Fragmento o Explicación del Código |
| :--- | :--- | :--- |
| **Componentes React** | `front/src/components/Encabezado.jsx`<br>`TarjetaProducto.jsx`, `Filtros.jsx`, `Carrito.jsx` | Componentes funcionales modulares reutilizados a lo largo de las páginas. |
| **Props con Desestructuración**| `front/src/components/TarjetaProducto.jsx` | `export default function TarjetaProducto({ producto, onAgregar }) { const { id, nombre, precio } = producto; ... }` |
| **`useState`** | `front/src/app/catalogo/page.jsx`<br>`front/src/app/admin/page.jsx` | Control reactivo del catálogo, filtro seleccionado, texto de búsqueda, carrito y alertas: `const [productos, setProductos] = useState([]);` |
| **`useEffect`** | `front/src/app/catalogo/page.jsx` | Dispara la carga asíncrona de datos desde la API al montar o al cambiar la categoría seleccionada: `useEffect(() => { cargar(); }, [categoriaSeleccionada]);` |
| **Módulos con `export` e `import`**| `front/src/lib/api.js` | Módulo independiente que encapsula las llamadas a la API: `export async function obtenerProductos() ...` |
| **Promesas y `async / await`** | `front/src/lib/api.js`<br>`front/src/app/catalogo/page.jsx` | Manejo asíncrono no bloqueante de las peticiones HTTP y lectura de respuestas JSON. |
| **`fetch`** | `front/src/lib/api.js` | Cliente HTTP nativo del navegador utilizado para consumir los endpoints REST: `const respuesta = await fetch(url);` |
| **JSON** | `api/src/rutas/rutasProductos.js`<br>`front/src/lib/api.js` | Formato estándar de intercambio de datos tanto en el `body` de las peticiones como en las respuestas: `res.status(200).json(productos);` |
| **Persistencia SQLite (`node:sqlite`)** | `api/src/repositorios/conexion.js`<br>`api/scripts/crear-bd.js` | Uso de `DatabaseSync` nativo de Node.js 22 para gestión de base de datos relacional local sin librerías externas pesadas. |

---

## 5. Auditoría de Seguridad de Dependencias (`npm audit`)

En cumplimiento de los requerimientos de seguridad:
* **En `api/`:** Se utiliza **Express 5.3.0 y Cors 2.8.5**, eliminando dependencias transitivas vulnerables de versiones anteriores de `body-parser` y `path-to-regexp`. Resultado: **0 vulnerabilidades**.
* **En `front/`:** Se fijó la versión exacta **Next.js 16.4.6** (con parches de seguridad para vulnerabilidades críticas de Server Actions / use cache publicadas en octubre 2026) y **React 19.0.0**. Resultado: **0 vulnerabilidades**.

---

## 6. Guía para el Video de Sustentación (Máximo 5 Minutos)

1. **Minuto 0:00 - 0:45 | Presentación del Equipo e Inicio:**
   - Presentar a las integrantes del equipo: **Alexandra Gómez** (`@alexaggira-creator`) y **Manuela Montes** (`@angiemontes-cell`).
   - Mostrar en terminal la ejecución de las dos partes: `api/` (`npm start` en el puerto 3001) y `front/` (`npm run dev` en el puerto 3000).
2. **Minuto 0:45 - 2:00 | Catálogo, Filtros y Carrito:**
   - Navegar a `http://localhost:3000/catalogo`. Mostrar cómo los productos se cargan desde la API SQLite.
   - Demostrar el filtro por categoría (ej. Solar) y el buscador reactivo.
   - Agregar 2 productos al carrito, mostrar el cálculo dinámico de ahorro mensual ($ COP) y meses de retorno.
   - Presionar **"Confirmar Pedido"** y evidenciar la notificación exitosa (`POST /api/pedidos`).
3. **Minuto 2:00 - 3:15 | Administración CRUD (/admin):**
   - Ir a `http://localhost:3000/admin`.
   - Llenar el formulario para crear un producto nuevo (ej. *Termotanque Solar 200L* a $1.850.000 COP) y presionar "Guardar Producto en la API" (`POST /api/productos`).
   - Ir al catálogo para mostrar que el nuevo producto ya aparece disponible con sus cálculos de ahorro.
   - Regresar a `/admin` y probar la eliminación de un producto con el botón "Borrar" (`DELETE /api/productos/:id`).
4. **Minuto 3:15 - 4:15 | Explicación del Recorrido por Capas:**
   - Abrir VS Code y mostrar el recorrido de una petición:
     1. `api/src/rutas/rutasProductos.js`: recibe la petición HTTP y el JSON.
     2. `api/src/servicios/servicioProductos.js`: ejecuta las validaciones y los cálculos de ahorro.
     3. `api/src/repositorios/repositorioProductos.js`: ejecuta la consulta SQL en SQLite (`node:sqlite`).
5. **Minuto 4:15 - 5:00 | Componente React y Cierre:**
   - Explicar un componente (por ejemplo, `TarjetaProducto.jsx` o `Carrito.jsx`), destacando el uso de props desestructuradas y `useState`.
   - Mostrar en consola `npm audit` en ambas carpetas con 0 vulnerabilidades y la etiqueta `ea3` en GitHub.
