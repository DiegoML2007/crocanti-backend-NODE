import { pool } from '../config/db.js';

export async function buscarUsuarioPorCorreoBD(correo) {
  const { rows } = await pool.query(
    'SELECT * FROM usuarios WHERE LOWER(correo) = LOWER($1) LIMIT 1',
    [correo]
  );
  return rows[0] || null;
}