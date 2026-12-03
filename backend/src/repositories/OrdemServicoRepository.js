// Responsável pela persistência e consulta
// das ordens de serviço.

import { pool } from '../database/connection.js';
import { OrdemServico } from '../models/OrdemServico.js';

export class OrdemServicoRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearOrdem(registro) {
    return new OrdemServico({
      id: registro.id,
      empresaId: registro.empresa_id,
      clienteId: registro.cliente_id,
      endereco: registro.endereco,
      observacoes: registro.observacoes,
      status: registro.status,
      criadoEm: registro.criado_em,
      atualizadoEm: registro.atualizado_em,
      iniciadoEm: registro.iniciado_em,
      concluidoEm: registro.concluido_em,
    });
  }

  // RN032: preservar clientes com ordens vinculadas.
  async existePorCliente(empresaId, clienteId) {
    const result = await this.connection.query(
      `
        SELECT EXISTS (
          SELECT 1 FROM ordens_servico
          WHERE empresa_id = $1
            AND cliente_id = $2
        ) AS existe
      `,
      [empresaId, clienteId]
    );

    return result.rows[0].existe;
  }

  async inserir(ordem) {
    const result = await this.connection.query(
      `
        INSERT INTO ordens_servico (
          empresa_id,
          cliente_id,
          endereco,
          observacoes,
          status
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `,
      [
        ordem.empresaId,
        ordem.clienteId,
        ordem.endereco,
        ordem.observacoes,
        ordem.status,
      ]
    );

    return this.mapearOrdem(result.rows[0]);
  }

  async listar(empresaId) {
    const result = await this.connection.query(
      `
        SELECT o.*, c.nome AS cliente_nome
        FROM ordens_servico o
        JOIN clientes c ON c.id = o.cliente_id
        WHERE o.empresa_id = $1
        ORDER BY o.criado_em DESC
      `,
      [empresaId]
    );

    return result.rows.map(registro => ({
      ...this.mapearOrdem(registro),
      clienteNome: registro.cliente_nome,
    }));
  }

  // RN058: retornar somente ordens atribuídas ao técnico.
  async listarPorTecnico(empresaId, usuarioId) {
    const result = await this.connection.query(
      `
        SELECT o.*, c.nome AS cliente_nome
        FROM ordens_servico o
        JOIN clientes c ON c.id = o.cliente_id
        JOIN reservas_agenda r ON r.ordem_id = o.id
        JOIN tecnicos t ON t.id = r.tecnico_id
        WHERE o.empresa_id = $1
          AND t.empresa_id = $1
          AND t.usuario_id = $2
        ORDER BY o.criado_em DESC
      `,
      [empresaId, usuarioId]
    );

    return result.rows.map(registro => ({
      ...this.mapearOrdem(registro),
      clienteNome: registro.cliente_nome,
    }));
  }

  async buscarPorId(empresaId, ordemId, bloquear = false) {
    const result = await this.connection.query(
      `
        SELECT o.*
        FROM ordens_servico o
        WHERE o.empresa_id = $1
          AND o.id = $2
        ${bloquear ? 'FOR UPDATE' : ''}
      `,
      [empresaId, ordemId]
    );

    return result.rows.length
      ? this.mapearOrdem(result.rows[0])
      : null;
  }

  async atualizar(ordem) {
    const result = await this.connection.query(
      `
        UPDATE ordens_servico
        SET cliente_id = $1,
            endereco = $2,
            observacoes = $3,
            status = $4,
            iniciado_em = $5,
            concluido_em = $6,
            atualizado_em = NOW()
        WHERE empresa_id = $7
          AND id = $8
        RETURNING *
      `,
      [
        ordem.clienteId,
        ordem.endereco,
        ordem.observacoes,
        ordem.status,
        ordem.iniciadoEm,
        ordem.concluidoEm,
        ordem.empresaId,
        ordem.id,
      ]
    );

    return result.rows.length
      ? this.mapearOrdem(result.rows[0])
      : null;
  }

  async excluir(empresaId, ordemId) {
    const result = await this.connection.query(
      `
        DELETE FROM ordens_servico
        WHERE empresa_id = $1
          AND id = $2
      `,
      [empresaId, ordemId]
    );

    return result.rowCount > 0;
  }
}