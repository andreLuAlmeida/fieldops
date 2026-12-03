// Responsável por persistir e recuperar os dados
// dos clientes armazenados no PostgreSQL.

import { pool } from '../database/connection.js';
import { Cliente } from '../models/Cliente.js';

export class ClienteRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearCliente(registro) {
    return new Cliente({
      id: registro.id,
      empresaId: registro.empresa_id,
      tipo: registro.tipo,
      nome: registro.nome,
      documento: registro.documento,
      email: registro.email,
      telefone: registro.telefone,
    });
  }

  async inserir(cliente) {
    const sql = `
      INSERT INTO clientes (
        empresa_id,
        tipo,
        nome,
        documento,
        email,
        telefone
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const valores = [
      cliente.empresaId,
      cliente.tipo,
      cliente.nome,
      cliente.documento,
      cliente.email,
      cliente.telefone,
    ];

    const result = await this.connection.query(
      sql,
      valores
    );

    return this.mapearCliente(result.rows[0]);
  }

  // NF005: recuperar apenas clientes da própria empresa.
  async listar(empresaId) {
    const sql = `
      SELECT *
      FROM clientes
      WHERE empresa_id = $1
      ORDER BY nome ASC
    `;

    const result = await this.connection.query(
      sql,
      [empresaId]
    );

    return result.rows.map(
      registro => this.mapearCliente(registro)
    );
  }

  async buscarPorId(empresaId, clienteId) {
    const sql = `
      SELECT *
      FROM clientes
      WHERE empresa_id = $1
        AND id = $2
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, clienteId]
    );

    return result.rows.length
      ? this.mapearCliente(result.rows[0])
      : null;
  }

  async buscarPorDocumento(empresaId, documento) {
    const sql = `
      SELECT *
      FROM clientes
      WHERE empresa_id = $1
        AND documento = $2
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, documento]
    );

    return result.rows.length
      ? this.mapearCliente(result.rows[0])
      : null;
  }

  async atualizar(cliente) {
    const sql = `
      UPDATE clientes
      SET nome = $1,
          documento = $2,
          email = $3,
          telefone = $4
      WHERE empresa_id = $5
        AND id = $6
      RETURNING *
    `;

    const valores = [
      cliente.nome,
      cliente.documento,
      cliente.email,
      cliente.telefone,
      cliente.empresaId,
      cliente.id,
    ];

    const result = await this.connection.query(
      sql,
      valores
    );

    return result.rows.length
      ? this.mapearCliente(result.rows[0])
      : null;
  }

  async excluir(empresaId, clienteId) {
    const sql = `
      DELETE FROM clientes
      WHERE empresa_id = $1
        AND id = $2
    `;

    const result = await this.connection.query(
      sql,
      [empresaId, clienteId]
    );

    return result.rowCount > 0;
  }
}
