
import { pool } from '../database/connection.js';

import { UsuarioRepository } from '../repositories/UsuarioRepository.js';
import { EmpresaRepository } from '../repositories/EmpresaRepository.js';
import { SessionRepository } from '../repositories/SessionRepository.js';

import { AppError } from '../errors/AppError.js';
import { generateToken, verifyToken } from '../utils/jwt.js';

// Responsável por controlar as requisições de autenticação,
// encerramento de sessão e alteração de senha dos usuários.
export class AuthService {
  constructor() {
    this.usuarioRepository = new UsuarioRepository();
    this.empresaRepository = new EmpresaRepository();
    this.sessionRepository = new SessionRepository();
  }

  async autenticar(email, senha) {
    const emailNormalizado = email.trim().toLowerCase();

    const usuario =
      await this.usuarioRepository.buscarPorEmail(
        emailNormalizado
      );

    // RN007: somente usuários ativos podem autenticar.
    if (!usuario || !usuario.estaAtivo()) {
      throw new AppError(
        'E-mail ou senha inválidos.',
        401
      );
    }

    const senhaValida =
      await usuario.verificarSenha(senha);

    if (!senhaValida) {
      throw new AppError(
        'E-mail ou senha inválidos.',
        401
      );
    }

    const empresa =
      await this.empresaRepository.buscarPorId(
        usuario.empresaId
      );

    const token = generateToken(usuario.toJSON());

    const payload = verifyToken(token);

    await this.sessionRepository.inserir(
      payload.jti,
      usuario.id,
      new Date(payload.exp * 1000)
    );

    return {
      token,
      usuario: usuario.toJSON(),
      empresa,
    };
  }

  // RN011: invalidar a sessão no servidor.
  async encerrarSessao(sessaoId, usuarioId) {
    await this.sessionRepository.excluir(
      sessaoId,
      usuarioId
    );
  }

  async alterarSenha(usuarioId, senhaAtual, novaSenha) {
    const connection = await pool.connect();

    try {
      await connection.query('BEGIN');

      const usuarioRepository =
        new UsuarioRepository(connection);

      const sessionRepository =
        new SessionRepository(connection);

      // Impede alterações concorrentes da senha.
      await connection.query(
        'SELECT id FROM usuarios WHERE id = $1 FOR UPDATE',
        [usuarioId]
      );

      const usuario =
        await usuarioRepository.buscarPorId(usuarioId);

      if (!usuario || !usuario.estaAtivo()) {
        throw new AppError(
          'Usuário não autorizado.',
          401
        );
      }

      const alterada = await usuario.alterarSenha(
        senhaAtual,
        novaSenha
      );

      if (!alterada) {
        throw new AppError(
          'Senha atual incorreta ou nova senha inválida.',
          400
        );
      }

      await usuarioRepository.atualizarSenha(
        usuario.id,
        usuario.senhaHash
      );

      //Mata todas as seções autenticadas da conta que mudou a senha
      await sessionRepository.excluirPorUsuario(
        usuario.id
      );

      await connection.query('COMMIT');

    } catch (error) {
      await connection.query('ROLLBACK');

      throw error;

    } finally {
      connection.release();
    }
  }
}
