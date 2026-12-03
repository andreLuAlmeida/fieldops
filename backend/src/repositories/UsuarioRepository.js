import { pool } from '../database/connection.js';

import { Administrador } from '../models/Administrador.js';
import { Tecnico } from '../models/Tecnico.js';

// Responsável pela persistência e consulta dos usuários,
// incluindo administradores e técnicos.
export class UsuarioRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearUsuario(registro) {
    const dados = {
      id: registro.id,
      empresaId: registro.empresa_id,
      nome: registro.nome,
      email: registro.email,
      senhaHash: registro.senha_hash,
      ativo: registro.ativo,
      avatarUrl: registro.avatar_url,
    };

    if (registro.perfil === 'ADMIN') {
      return new Administrador(dados);
    }

    if (registro.perfil === 'TECNICO') {
      return new Tecnico(dados);
    }

    throw new Error('Perfil de usuário inválido.');
  }

  async inserir(usuario) {
    const sql = `
      INSERT INTO usuarios (
        empresa_id,
        nome,
        email,
        senha_hash,
        perfil,
        ativo,
        avatar_url
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const valores = [
      usuario.empresaId,
      usuario.nome,
      usuario.email,
      usuario.senhaHash,
      usuario.obterPerfil(),
      usuario.ativo,
      usuario.avatarUrl,
    ];

    const result = await this.connection.query(
      sql,
      valores
    );

    return this.mapearUsuario(result.rows[0]);
  }

  async buscarPorId(id) {
    const result = await this.connection.query(
      'SELECT * FROM usuarios WHERE id = $1',
      [id]
    );

    return result.rows.length
      ? this.mapearUsuario(result.rows[0])
      : null;
  }

  async buscarPorEmail(email) {
    const result = await this.connection.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [email]
    );

    return result.rows.length
      ? this.mapearUsuario(result.rows[0])
      : null;
  }

  async existeEmail(email) {
    const sql = `
      SELECT EXISTS (
        SELECT 1
        FROM usuarios
        WHERE email = $1
      ) AS existe
    `;

    const result = await this.connection.query(
      sql,
      [email]
    );

    return result.rows[0].existe;
  }

  async atualizarSenha(usuarioId, senhaHash) {
    await this.connection.query(
      'UPDATE usuarios SET senha_hash = $1 WHERE id = $2',
      [senhaHash, usuarioId]
    );
  }
}
