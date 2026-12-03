import { pool } from '../database/connection.js';
import { Servico } from '../models/Servico.js';

// Responsável pela persistência e consulta
// dos serviços cadastrados no PostgreSQL.

export class ServicoRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearServico(registro) {
    return new Servico({
      id: registro.id,
      empresaId: registro.empresa_id,
      nome: registro.nome,
      descricao: registro.descricao,
      duracaoMinutos: registro.duracao_minutos,
      valorReferencia: Number(registro.valor_referencia),
    });
  }

  async inserir(servico) {
    const sql = `
      INSERT INTO servicos (
        empresa_id,
        nome,
        descricao,
        duracao_minutos,
        valor_referencia
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const result = await this.connection.query(sql, [
      servico.empresaId,
      servico.nome,
      servico.descricao,
      servico.duracaoMinutos,
      servico.valorReferencia,
    ]);

    return this.mapearServico(result.rows[0]);
  }

  // RN046: consultar serviços da própria empresa.
  async listar(empresaId) {
    const sql = `
      SELECT *
      FROM servicos
      WHERE empresa_id = $1
      ORDER BY nome ASC
    `;

    const result = await this.connection.query(
      sql,
      [empresaId]
    );

    return result.rows.map(
      registro => this.mapearServico(registro)
    );
  }

  async buscarPorId(empresaId, servicoId) {
    const sql = `
      SELECT *
      FROM servicos
      WHERE empresa_id = $1
        AND id = $2
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, servicoId]
    );

    return result.rows.length
      ? this.mapearServico(result.rows[0])
      : null;
  }

  // RN042: nome único dentro da empresa.
  async existeNome(empresaId, nome) {
    const sql = `
      SELECT EXISTS (
        SELECT 1
        FROM servicos
        WHERE empresa_id = $1
          AND LOWER(nome) = LOWER($2)
      ) AS existe
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, nome]
    );

    return result.rows[0].existe;
  }
}