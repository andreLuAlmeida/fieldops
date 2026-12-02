
import { pool } from '../database/connection.js';
import { Empresa } from '../models/Empresa.js';

//Realiza transações com o banco para a entidade Empresa
export class EmpresaRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearEmpresa(registro) {
    return new Empresa({
      id: registro.id,
      nome: registro.nome,
      cnpj: registro.cnpj,
      criadoEm: registro.criado_em,
    });
  }

  async inserir(empresa) {
    const sql = `
      INSERT INTO empresas (nome, cnpj)
      VALUES ($1, $2)
      RETURNING *
    `;

    const valores = [
      empresa.nome,
      empresa.cnpj,
    ];

    const result = await this.connection.query(
      sql,
      valores
    );

    return this.mapearEmpresa(result.rows[0]);
  }

  async buscarPorId(empresaId) {
    const sql = `
      SELECT *
      FROM empresas
      WHERE id = $1
    `;

    const result = await this.connection.query(
      sql,
      [empresaId]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return this.mapearEmpresa(result.rows[0]);
  }

  async existeCnpj(cnpj) {
    const sql = `
      SELECT EXISTS (
        SELECT 1
        FROM empresas
        WHERE cnpj = $1
      ) AS existe
    `;

    const result = await this.connection.query(
      sql,
      [cnpj]
    );

    return result.rows[0].existe;
  }
}
