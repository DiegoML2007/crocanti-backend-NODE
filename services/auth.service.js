import { buscarUsuarioPorCorreoBD } from '../repositories/usuarios.repository.js';

function obtenerTurnoActual() {
  const ahora = new Date();
  const horaDecimal = ahora.getHours() + ahora.getMinutes() / 60;
  if (horaDecimal >= 6 && horaDecimal < 13) return 'manana';
  if (horaDecimal >= 13 && horaDecimal < 24) return 'tarde';
  return null;
}

export async function loginService({ correo, clave }) {
  const correoLimpio = (correo || '').trim();
  const claveLimpia = clave || '';

  if (!correoLimpio || !claveLimpia) {
    const error = new Error('Debes ingresar correo y contraseña.');
    error.status = 400;
    throw error;
  }

  const usuario = await buscarUsuarioPorCorreoBD(correoLimpio);
  const passwordBD = usuario?.password ?? usuario?.clave;

  if (!usuario || passwordBD !== claveLimpia) {
    const error = new Error('Credenciales inválidas.');
    error.status = 401;
    throw error;
  }

  const rol = (usuario.rol || '').toLowerCase();
  if (rol === 'empleado') {
    const turnoActual = obtenerTurnoActual();
    const turnoUsuario = (usuario.turno || '').toLowerCase();
    if (!turnoActual || turnoUsuario !== turnoActual) {
      const error = new Error(
        `Acceso denegado: tu cuenta es del turno ${usuario.turno || 'asignado'} y no corresponde al horario actual.`
      );
      error.status = 403;
      throw error;
    }
  }

  return {
    id: usuario.id,
    nombre: usuario.nombre || correoLimpio.split('@')[0],
    correo: usuario.correo,
    rol: usuario.rol,
    turno: usuario.turno || null,
  };
}
