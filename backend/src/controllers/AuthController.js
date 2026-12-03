
import { AuthService } from '../services/AuthService.js';
import { EmpresaRepository } from '../repositories/EmpresaRepository.js';

import {
  loginSchema,
  alterarSenhaSchema,
  validarDados,
} from '../validators/authValidator.js';

const authService = new AuthService();
const empresaRepository = new EmpresaRepository();

// Responsável por controlar as requisições de autenticação,
// encerramento de sessão e alteração de senha dos usuários.
export class AuthController {
  async autenticar(req, res, next) {
    try {
      const dados = validarDados(
        loginSchema,
        req.body
      );

      const resultado = await authService.autenticar(
        dados.email,
        dados.senha
      );

      return res.status(200).json(resultado);

    } catch (error) {
      next(error);
    }
  }

  async encerrarSessao(req, res, next) {
    try {
      await authService.encerrarSessao(
        req.sessaoId,
        req.usuario.id
      );

      return res.status(204).end();

    } catch (error) {
      next(error);
    }
  }

  async alterarSenha(req, res, next) {
    try {
      const dados = validarDados(
        alterarSenhaSchema,
        req.body
      );

      await authService.alterarSenha(
        req.usuario.id,
        dados.senhaAtual,
        dados.novaSenha
      );

      return res.status(200).json({
        message: 'Senha alterada com sucesso.',
      });

    } catch (error) {
      next(error);
    }
  }

  async consultarSessao(req, res, next) {
    try {
      const empresa =
        await empresaRepository.buscarPorId(
          req.usuario.empresaId
        );

      return res.status(200).json({
        usuario: req.usuario,
        empresa,
      });

    } catch (error) {
      next(error);
    }
  }
}
