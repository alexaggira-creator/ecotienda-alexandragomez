const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * Módulo de cliente HTTP para consumir la API REST de Voltaica
 * Maneja peticiones con fetch (async/await) y tratamiento de errores centralizado.
 */

// 1. Obtener lista de productos con filtro opcional de categoría
export async function obtenerProductos(categoria = '') {
  try {
    const url = categoria && categoria !== 'todas'
      ? `${API_BASE_URL}/productos?categoria=${encodeURIComponent(categoria)}`
      : `${API_BASE_URL}/productos`;

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status} al consultar productos`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en obtenerProductos:', error);
    throw error;
  }
}

// 2. Obtener un producto por ID
export async function obtenerProductoPorId(id) {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/productos/${id}`);
    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status}: Producto no encontrado`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en obtenerProductoPorId:', error);
    throw error;
  }
}

// 3. Crear un nuevo producto (POST)
export async function crearProducto(datosProducto) {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/productos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datosProducto)
    });

    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status} al crear producto`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en crearProducto:', error);
    throw error;
  }
}

// 4. Modificar un producto existente (PUT)
export async function actualizarProducto(id, datosProducto) {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/productos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datosProducto)
    });

    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status} al actualizar producto`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en actualizarProducto:', error);
    throw error;
  }
}

// 5. Eliminar un producto (DELETE)
export async function eliminarProducto(id) {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/productos/${id}`, {
      method: 'DELETE'
    });

    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status} al eliminar producto`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en eliminarProducto:', error);
    throw error;
  }
}

// 6. Confirmar y guardar un pedido (POST)
export async function crearPedido(datosPedido) {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/pedidos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datosPedido)
    });

    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status} al procesar el pedido`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en crearPedido:', error);
    throw error;
  }
}

// 7. Listar todos los pedidos (GET)
export async function obtenerPedidos() {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/pedidos`);
    if (!respuesta.ok) {
      const errorData = await respuesta.json().catch(() => ({}));
      throw new Error(errorData.error || `Error ${respuesta.status} al consultar pedidos`);
    }
    return await respuesta.json();
  } catch (error) {
    console.error('Error en obtenerPedidos:', error);
    throw error;
  }
}

// Utilidad: Formatear moneda colombiana ($ COP)
export function formatearMoneda(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(valor || 0);
}
