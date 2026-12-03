import { pool } from '../database/connection.js';

import { Tecnico } from '../models/Tecnico.js';

import { TecnicoRepository } from '../repositories/TecnicoRepository.js';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

import { AppError } from '../errors/AppError.js';
import { hashPassword } from '../utils/password.js';

// Responsável pelas regras de negócio relacionadas
// ao cadastro e à consulta dos técnicos da empresa.
export class TecnicoService {
  constructor() {
    this.tecnicoRepository = new TecnicoRepository();
  }

  // Converter o técnico em uma representação pública.
  apresentar(tecnico) {
    return {
      id: tecnico.idTecnico,
      usuarioId: tecnico.id,
      empresaId: tecnico.empresaId,
      nome: tecnico.nome,
      email: tecnico.email,
      telefone: tecnico.telefone,
      ativo: tecnico.ativo,
      criadoEm: tecnico.criadoEm,
    };
  }

  // RF009: cadastrar técnico e sua conta de acesso.
  async cadastrar(empresaId, dados) {
    const email = dados.email.trim().toLowerCase();

    const senhaHash = await hashPassword(dados.senha);

    const connection = await pool.connect();

    try {
      await connection.query('BEGIN');

      const usuarioRepository =
        new UsuarioRepository(connection);

      const tecnicoRepository =
        new TecnicoRepository(connection);

      // RN004: e-mail único no sistema.
      if (await usuarioRepository.existeEmail(email)) {
        throw new AppError(
          'E-mail já cadastrado.',
          409
        );
      }

      // RN035, RN036 e RN037: vincular o técnico
      // à empresa e criar uma conta ativa.
      const tecnico = new Tecnico({
        empresaId,
        nome: dados.nome.trim(),
        email,
        senhaHash,
        telefone: dados.telefone.trim(),
        ativo: true,
      });

      const usuarioCadastrado =
        await usuarioRepository.inserir(tecnico);

      tecnico.id = usuarioCadastrado.id;

      const tecnicoCadastrado =
        await tecnicoRepository.inserir(tecnico);

      await connection.query('COMMIT');

      return this.apresentar(tecnicoCadastrado);

    } catch (error) {
      await connection.query('ROLLBACK');

      if (error.code === '23505') {
        throw new AppError(
          'E-mail ou técnico já cadastrado.',
          409
        );
      }

      throw error;

    } finally {
      connection.release();
    }
  }

  // RF010: listar técnicos ativos e inativos.
  async listar(empresaId) {
    const tecnicos =
      await this.tecnicoRepository.listar(empresaId);

    return tecnicos.map(
      tecnico => this.apresentar(tecnico)
    );
  }

  // RF010: consultar um técnico específico.
  async consultar(empresaId, tecnicoId) {
    const tecnico =
      await this.tecnicoRepository.buscarPorId(
        empresaId,
        tecnicoId
      );

    if (!tecnico) {
      throw new AppError(
        'Técnico não encontrado.',
        404
      );
    }

    return this.apresentar(tecnico);
  }
}
