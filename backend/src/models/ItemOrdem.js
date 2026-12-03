// Responsável por representar os itens de uma ordem
// e calcular seus valores e durações.

export class ItemOrdem {
  constructor({
    id = null,
    ordemId = null,
    servicoId,
    quantidade,
    valorUnitario,
  }) {
    this.id = id;
    this.ordemId = ordemId;
    this.servicoId = servicoId;
    this.quantidade = quantidade;
    this.valorUnitario = valorUnitario;
  }

  // RN050: quantidade inteira e positiva.
  validarQuantidade() {
    return (
      Number.isInteger(this.quantidade) &&
      this.quantidade > 0
    );
  }

  validarValorUnitario() {
    return (
      Number.isFinite(this.valorUnitario) &&
      this.valorUnitario >= 0
    );
  }

  calcularSubtotal() {
    return (
      Math.round(this.valorUnitario * 100) *
      this.quantidade
    ) / 100;
  }

  calcularDuracao(duracaoMinutos) {
    return duracaoMinutos * this.quantidade;
  }
}