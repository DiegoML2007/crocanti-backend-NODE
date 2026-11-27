import { Router } from 'express';
import {
  getPedidos,
  getPedidoById,
  postPedido,
} from '../controllers/pedidos.controller.js';

const router = Router();

router.get('/', getPedidos);
router.get('/:id', getPedidoById);
router.post('/', postPedido);

export default router;