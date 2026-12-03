// Responsável pela persistência e consulta
// dos itens vinculados às ordens de serviço.

import { pool } from '../database/connection.js';
import { ItemOrdem } from '../models/ItemOrdem.js';

export class ItemOrdemRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearItem(registro) {
    return new ItemOrdem({
      id: registro.id,
      ordemId: registro.ordem_id,
      servicoId: registro.servico_id,
      quantidade: registro.quantidade,
      valorUnitario: Number(registro.valor_unitario),
    });
  }

  async inserir(ordemId, item) {
    const result = await this.connection.query(
      `
        INSERT INTO itens_ordem (
          ordem_id,
          servico_id,
          quantidade,
          valor_unitario
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `,
      [
        ordemId,
        item.servicoId,
        item.quantidade,
        item.valorUnitario,
      ]
    );

    return this.mapearItem(result.rows[0]);
  }

  async listarPorOrdem(ordemId) {
    const result = await this.connection.query(
      `
        SELECT i.*, s.nome AS servico_nome
        FROM itens_ordem i
        JOIN servicos s ON s.id = i.servico_id
        WHERE i.ordem_id = $1
        ORDER BY s.nome, i.id
      `,
      [ordemId]
    );

    return result.rows.map(registro => ({
      ...this.mapearItem(registro),
      servicoNome: registro.servico_nome,
    }));
  }

  async excluirPorOrdem(ordemId) {
    await this.connection.query(
      'DELETE FROM itens_ordem WHERE ordem_id = $1',
      [ordemId]
    );
  }
}