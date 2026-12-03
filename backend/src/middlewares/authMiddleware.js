
import { verifyToken } from '../utils/jwt.js';

import { UsuarioRepository } from '../repositories/UsuarioRepository.js';
import { SessionRepository } from '../repositories/SessionRepository.js';

import { AppError } from '../errors/AppError.js';

const usuarioRepository = new UsuarioRepository();
const sessionRepository = new SessionRepository();

// Responsável por verificar a autenticação dos usuários,
// validar suas sessões e controlar o acesso por perfil.

// RN009 e RN010: proteger recursos da aplicação.
export async function autenticarUsuario(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      throw new AppError(
        'Token de autenticação não informado.',
        401
      );
    }

    const token = authorization.slice(7);

    let payload;

    try {
      payload = verifyToken(token);
    } catch {
      throw new AppError(
        'Token inválido ou expirado.',
        401
      );
    }

    if (!payload.jti || !payload.sub) {
      throw new AppError('Sessão inválida.', 401);
    }

    const sessaoAtiva =
      await sessionRepository.existeSessaoAtiva(
        payload.jti,
        payload.sub
      );

    if (!sessaoAtiva) {
      throw new AppError(
        'Sessão encerrada ou expirada.',
        401
      );
    }

    const usuario =
      await usuarioRepository.buscarPorId(payload.sub);

    if (!usuario || !usuario.estaAtivo()) {
      throw new AppError(
        'Usuário não autorizado.',
        401
      );
    }

    req.usuario = usuario.toJSON();
    req.sessaoId = payload.jti;

    next();

  } catch (error) {
    next(error);
  }
}

// RN008: autorização baseada no perfil do usuário.
export function autorizarPerfis(...perfis) {
  return (req, res, next) => {
    if (!req.usuario) {
      return next(
        new AppError('Usuário não autenticado.', 401)
      );
    }

    if (!perfis.includes(req.usuario.perfil)) {
      return next(
        new AppError('Acesso não autorizado.', 403)
      );
    }

    next();
  };
}
