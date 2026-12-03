// Responsável por representar uma reserva de agenda
// e validar o intervalo de atendimento.

export class ReservaAgenda {
  constructor({
    id = null,
    ordemId = null,
    tecnicoId,
    inicio,
    fim,
  }) {
    this.id = id;
    this.ordemId = ordemId;
    this.tecnicoId = tecnicoId;
    this.inicio = new Date(inicio);
    this.fim = new Date(fim);
  }

  // RN051: o início deve anteceder o fim.
  validarIntervalo() {
    return (
      Number.isFinite(this.inicio.getTime()) &&
      Number.isFinite(this.fim.getTime()) &&
      this.inicio < this.fim
    );
  }

  calcularDuracao() {
    return (this.fim - this.inicio) / 60000;
  }

  sobrepoe(outraReserva) {
    return (
      this.inicio < outraReserva.fim &&
      this.fim > outraReserva.inicio
    );
  }

  reagendar(inicio, fim) {
    this.inicio = new Date(inicio);
    this.fim = new Date(fim);
  }
}