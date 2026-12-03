
import { pool } from '../database/connection.js';

import { Empresa } from '../models/Empresa.js';
import { Administrador } from '../models/Administrador.js';

import { EmpresaRepository } from '../repositories/EmpresaRepository.js';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

import { AppError } from '../errors/AppError.js';
import { hashPassword } from '../utils/password.js';

// Responsável por coordenar as regras de negócio da "entidade" Empresa
export class EmpresaService {
  async cadastrar(dados) {
    const {
      nomeEmpresa,
      cnpj,
      nomeAdministrador,
      email,
      senha,
    } = dados;

    const documento = cnpj.replace(/\D/g, '');
    const emailNormalizado = email.trim().toLowerCase();

    // RN001: o CNPJ da empresa deve ser válido e único.
    if (!Empresa.validarCnpj(documento)) {
      throw new AppError('CNPJ inválido.', 400);
    }

    const senhaHash = await hashPassword(senha);

    const connection = await pool.connect();

    try {
      await connection.query('BEGIN');

      const empresaRepository = new EmpresaRepository(connection);

      const usuarioRepository = new UsuarioRepository(connection);

      if (await empresaRepository.existeCnpj(documento)) {
        throw new AppError(
          'CNPJ já cadastrado.',
          409
        );
      }

      if (await usuarioRepository.existeEmail(emailNormalizado)) {
        throw new AppError(
          'E-mail já cadastrado.',
          409
        );
      }

      const empresa = new Empresa({
        nome: nomeEmpresa.trim(),
        cnpj: documento,
      });

      const empresaCadastrada = await empresaRepository.inserir(empresa);

      // RN002 e RN003: toda empresa possui um administrador inicial.
      const administrador = new Administrador({
        empresaId: empresaCadastrada.id,
        nome: nomeAdministrador.trim(),
        email: emailNormalizado,
        senhaHash,
        ativo: true,
      });

      const administradorCadastrado = await usuarioRepository.inserir(administrador);

      await connection.query('COMMIT');

      return {
        empresa: empresaCadastrada,
        usuario: administradorCadastrado.toJSON(),
      };

    } catch (error) {
      await connection.query('ROLLBACK');

      if (error.code === '23505') {
        throw new AppError(
          'CNPJ ou e-mail já cadastrado.',
          409
        );
      }

      throw error;

    } finally {
      connection.release();
    }
  }
}
