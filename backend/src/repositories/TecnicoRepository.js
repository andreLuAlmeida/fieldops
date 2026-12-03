import { pool } from '../database/connection.js';
import { Tecnico } from '../models/Tecnico.js';

// Responsável pela persistência e consulta dos técnicos,
// relacionando as tabelas usuarios e tecnicos.
export class TecnicoRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearTecnico(registro) {
    return new Tecnico({
      id: registro.usuario_id,
      idTecnico: registro.id_tecnico,
      empresaId: registro.empresa_id,
      nome: registro.nome,
      email: registro.email,
      ativo: registro.ativo,
      telefone: registro.telefone,
      avatarUrl: registro.avatar_url,
      criadoEm: registro.criado_em,
    });
  }

  async inserir(tecnico) {
    const sql = `
      INSERT INTO tecnicos (
        empresa_id,
        usuario_id,
        telefone
      )
      VALUES ($1, $2, $3)
      RETURNING id
    `;

    const result = await this.connection.query(
      sql,
      [
        tecnico.empresaId,
        tecnico.id,
        tecnico.telefone,
      ]
    );

    return this.buscarPorId(
      tecnico.empresaId,
      result.rows[0].id
    );
  }

  // RN035 e RN038: consultar técnicos da própria empresa.
  async listar(empresaId) {
    const sql = `
      SELECT
        t.id AS id_tecnico,
        t.usuario_id,
        t.empresa_id,
        t.telefone,
        t.criado_em,
        u.nome,
        u.email,
        u.ativo,
        u.avatar_url
      FROM tecnicos t
      INNER JOIN usuarios u
        ON u.id = t.usuario_id
        AND u.empresa_id = t.empresa_id
      WHERE t.empresa_id = $1
      ORDER BY u.nome ASC
    `;

    const result = await this.connection.query(
      sql,
      [empresaId]
    );

    return result.rows.map(
      registro => this.mapearTecnico(registro)
    );
  }

  async buscarPorId(empresaId, tecnicoId) {
    const sql = `
      SELECT
        t.id AS id_tecnico,
        t.usuario_id,
        t.empresa_id,
        t.telefone,
        t.criado_em,
        u.nome,
        u.email,
        u.ativo,
        u.avatar_url
      FROM tecnicos t
      INNER JOIN usuarios u
        ON u.id = t.usuario_id
        AND u.empresa_id = t.empresa_id
      WHERE t.empresa_id = $1
        AND t.id = $2
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, tecnicoId]
    );

    return result.rows.length
      ? this.mapearTecnico(result.rows[0])
      : null;
  }
}
