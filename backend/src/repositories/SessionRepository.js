import { pool } from '../database/connection.js';

export class SessionRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  async inserir(id, usuarioId, expiraEm) {
    const sql = `
      INSERT INTO sessoes (
        id,
        usuario_id,
        expira_em
      )
      VALUES ($1, $2, $3)
    `;

    await this.connection.query(sql, [
      id,
      usuarioId,
      expiraEm,
    ]);
  }

  async existeSessaoAtiva(id, usuarioId) {
    const sql = `
      SELECT EXISTS (
        SELECT 1
        FROM sessoes
        WHERE id = $1
          AND usuario_id = $2
          AND expira_em > NOW()
      ) AS existe
    `;

    const result = await this.connection.query(
      sql,
      [id, usuarioId]
    );

    return result.rows[0].existe;
  }

  async excluir(id, usuarioId) {
    await this.connection.query(
      `DELETE FROM sessoes
       WHERE id = $1 AND usuario_id = $2`,
      [id, usuarioId]
    );
  }

  async excluirPorUsuario(usuarioId) {
    await this.connection.query(
      'DELETE FROM sessoes WHERE usuario_id = $1',
      [usuarioId]
    );
  }
}