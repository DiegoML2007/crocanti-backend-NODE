import {
  listarPedidosService,
  buscarPedidoService,
  crearPedidoService,
} from '../services/pedidos.service.js';

export async function getPedidos(req, res, next) {
  try {
    const pedidos = await listarPedidosService();
    res.status(200).json(pedidos);
  } catch (err) {
    next(err);
  }
}

export async function getPedidoById(req, res, next) {
  try {
    const pedido = await buscarPedidoService(req.params.id);
    res.status(200).json(pedido);
  } catch (err) {
    next(err);
  }
}

export async function postPedido(req, res, next) {
  try {
    const creado = await crearPedidoService(req.body);
    res.status(201).json(creado);
  } catch (err) {
    next(err);
  }
}