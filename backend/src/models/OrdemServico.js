// Responsável por representar a ordem de serviço
// e controlar seu ciclo de vida.

import { AppError } from '../errors/AppError.js';

export class OrdemServico {
  constructor({
    id = null,
    empresaId,
    clienteId,
    endereco,
    observacoes = null,
    status = 'AGENDADA',
    criadoEm = null,
    atualizadoEm = null,
    iniciadoEm = null,
    concluidoEm = null,
    itens = [],
    reserva = null,
  }) {
    this.id = id;
    this.empresaId = empresaId;
    this.clienteId = clienteId;
    this.endereco = endereco;
    this.observacoes = observacoes;
    this.status = status;
    this.criadoEm = criadoEm;
    this.atualizadoEm = atualizadoEm;
    this.iniciadoEm = iniciadoEm;
    this.concluidoEm = concluidoEm;
    this.itens = itens;
    this.reserva = reserva;
  }

  adicionarItem(item) {
    this.itens.push(item);
  }

  removerItem(item) {
    this.itens = this.itens.filter(
      atual => atual !== item
    );
  }

  definirReserva(reserva) {
    this.reserva = reserva;
  }

  calcularValorTotal() {
    return this.itens.reduce(
      (total, item) =>
        total +
        Math.round(item.valorUnitario * 100) *
        item.quantidade,
      0
    ) / 100;
  }

  // RN056: somente ordens agendadas podem ser alteradas.
  podeAlterar() {
    return (
      this.status === 'AGENDADA' &&
      !this.iniciadoEm
    );
  }

  // RN057: excluir apenas ordens não executadas.
  podeExcluir() {
    return this.podeAlterar();
  }

  atualizarDados(clienteId, endereco, observacoes) {
    if (!this.podeAlterar()) {
      throw new AppError(
        'Somente ordens agendadas podem ser alteradas.',
        409
      );
    }

    this.clienteId = clienteId;
    this.endereco = endereco;
    this.observacoes = observacoes;
  }

  // RN060: iniciar somente ordens agendadas.
  iniciar() {
    if (!this.podeAlterar()) {
      throw new AppError(
        'O atendimento não pode ser iniciado.',
        409
      );
    }

    this.status = 'EM_ANDAMENTO';
    this.iniciadoEm = new Date();
  }

  // RN061 e RN062: concluir atendimento em andamento.
  concluir() {
    if (
      this.status !== 'EM_ANDAMENTO' ||
      !this.iniciadoEm
    ) {
      throw new AppError(
        'O atendimento precisa estar em andamento.',
        409
      );
    }

    this.status = 'CONCLUIDA';
    this.concluidoEm = new Date();
  }
}