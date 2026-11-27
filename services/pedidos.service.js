import {
  obtenerPedidosBD,
  obtenerPedidoPorIdBD,
  insertarPedidoBD,
} from '../repositories/pedidos.repository.js';

export async function listarPedidosService() {
  return await obtenerPedidosBD();
}

export async function buscarPedidoService(id) {
  const pedido = await obtenerPedidoPorIdBD(id);
  if (!pedido) {
    const error = new Error('Pedido no encontrado.');
    error.status = 404;
    throw error;
  }
  return pedido;
}

export async function crearPedidoService(datos) {
  const nombre_cliente = (datos.nombre_cliente || '').trim();
  const productos = (datos.productos || '').trim();
  const hora_recojo = (datos.hora_recojo || '').trim();
  const id_usuario = datos.id_usuario ?? null;

  if (!nombre_cliente || !productos || !hora_recojo) {
    const error = new Error(
      'Faltan datos obligatorios: nombre_cliente, productos y hora_recojo.'
    );
    error.status = 400;
    throw error;
  }

  if (hora_recojo < '11:00' || hora_recojo > '22:30') {
    const error = new Error(
      'La hora de recojo debe estar entre las 11:00 y las 22:30.'
    );
    error.status = 400;
    throw error;
  }

  return await insertarPedidoBD({
    id_usuario,
    nombre_cliente,
    productos,
    hora_recojo,
  });
}