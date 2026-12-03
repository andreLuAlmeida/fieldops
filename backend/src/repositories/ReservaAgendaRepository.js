// Responsável pela persistência das reservas
// e pela verificação de conflitos de agenda.

import { pool } from '../database/connection.js';
import { ReservaAgenda } from '../models/ReservaAgenda.js';

export class ReservaAgendaRepository {
  constructor(connection = pool) {
    this.connection = connection;
  }

  mapearReserva(registro) {
    return new ReservaAgenda({
      id: registro.id,
      ordemId: registro.ordem_id,
      tecnicoId: registro.tecnico_id,
      inicio: registro.inicio,
      fim: registro.fim,
    });
  }

  async inserir(ordemId, reserva) {
    const result = await this.connection.query(
      `
        INSERT INTO reservas_agenda (
          ordem_id,
          tecnico_id,
          inicio,
          fim
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `,
      [
        ordemId,
        reserva.tecnicoId,
        reserva.inicio,
        reserva.fim,
      ]
    );

    return this.mapearReserva(result.rows[0]);
  }

  async buscarPorOrdem(ordemId) {
    const result = await this.connection.query(
      `
        SELECT
          r.*,
          u.id AS tecnico_usuario_id,
          u.nome AS tecnico_nome
        FROM reservas_agenda r
        JOIN tecnicos t ON t.id = r.tecnico_id
        JOIN usuarios u ON u.id = t.usuario_id
        WHERE r.ordem_id = $1
      `,
      [ordemId]
    );

    if (!result.rows.length) {
      return null;
    }

    const registro = result.rows[0];

    return {
      ...this.mapearReserva(registro),
      tecnicoUsuarioId: registro.tecnico_usuario_id,
      tecnicoNome: registro.tecnico_nome,
    };
  }

  // RN051: verificar sobreposição de reservas.
  async existeConflito(reserva, ordemId = null) {
    const result = await this.connection.query(
      `
        SELECT EXISTS (
          SELECT 1
          FROM reservas_agenda
          WHERE tecnico_id = $1
            AND inicio < $3
            AND fim > $2
            AND (
              $4::uuid IS NULL
              OR ordem_id <> $4::uuid
            )
        ) AS existe
      `,
      [
        reserva.tecnicoId,
        reserva.inicio,
        reserva.fim,
        ordemId,
      ]
    );

    return result.rows[0].existe;
  }

  async atualizar(ordemId, reserva) {
    const result = await this.connection.query(
      `
        UPDATE reservas_agenda
        SET tecnico_id = $1,
            inicio = $2,
            fim = $3
        WHERE ordem_id = $4
        RETURNING *
      `,
      [
        reserva.tecnicoId,
        reserva.inicio,
        reserva.fim,
        ordemId,
      ]
    );

    return result.rows.length
      ? this.mapearReserva(result.rows[0])
      : null;
  }

  async excluirPorOrdem(ordemId) {
    await this.connection.query(
      'DELETE FROM reservas_agenda WHERE ordem_id = $1',
      [ordemId]
    );
  }
}