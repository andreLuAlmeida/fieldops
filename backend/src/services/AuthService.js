
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';
import { EmpresaRepository } from '../repositories/EmpresaRepository.js';

import { AppError } from '../errors/AppError.js';
import { generateToken } from '../utils/jwt.js';

// Responsável por coordenar as regras de negócio do processo de autenticação
export class AuthService {
  constructor() {
    this.usuarioRepository = new UsuarioRepository();
    this.empresaRepository = new EmpresaRepository();
  }

  async autenticar(email, senha) {
    const emailNormalizado = email.trim().toLowerCase();

    const usuario =
      await this.usuarioRepository.buscarPorEmail(
        emailNormalizado
      );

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

    return {
      token,
      usuario: usuario.toJSON(),
      empresa,
    };
  }

  async alterarSenha(usuarioId, senhaAtual, novaSenha) {
    const usuario =
      await this.usuarioRepository.buscarPorId(
        usuarioId
      );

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

    await this.usuarioRepository.atualizarSenha(
      usuario.id,
      usuario.senhaHash
    );
  }
}
