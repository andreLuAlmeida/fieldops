import { pool } from '../database/connection.js';

// Responsável pela persistência e consulta das ordens de serviço.

export class OrdemServicoRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  // RN032: verificar se existem ordens vinculadas ao cliente.
  async existePorCliente(empresaId, clienteId) {
    const sql = `
      SELECT EXISTS (
        SELECT 1
        FROM ordens_servico
        WHERE empresa_id = $1
          AND cliente_id = $2
      ) AS existe
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, clienteId]
    );

    return result.rows[0].existe;
  }
}
