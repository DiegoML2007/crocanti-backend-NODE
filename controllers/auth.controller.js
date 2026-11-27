import { loginService } from '../services/auth.service.js';

export async function postLogin(req, res, next) {
  try {
    const usuario = await loginService(req.body);
    res.status(200).json({
      mensaje: 'Inicio de sesión exitoso',
      usuario,
    });
  } catch (err) {
    next(err);
  }
}