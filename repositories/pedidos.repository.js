import { pool } from '../config/db.js';

export async function obtenerPedidosBD() {
  const { rows } = await pool.query(
    'SELECT * FROM pedidos_recojo ORDER BY id DESC'
  );
  return rows;
}

export async function obtenerPedidoPorIdBD(id) {
  const { rows } = await pool.query(
    'SELECT * FROM pedidos_recojo WHERE id = $1',
    [id]
  );
  return rows[0] || null;
}

export async function insertarPedidoBD({ id_usuario, nombre_cliente, productos, hora_recojo }) {
  const { rows } = await pool.query(
    `INSERT INTO pedidos_recojo (id_usuario, nombre_cliente, productos, hora_recojo, estado)
     VALUES ($1, $2, $3, $4, 'pendiente')
     RETURNING *`,
    [id_usuario, nombre_cliente, productos, hora_recojo]
  );
  return rows[0];
}