// Responsável por representar os serviços da empresa
// e validar seus atributos de duração e valor.

export class Servico {
  constructor({
    id = null,
    empresaId,
    nome,
    descricao = null,
    duracaoMinutos,
    valorReferencia,
  }) {
    this.id = id;
    this.empresaId = empresaId;
    this.nome = nome;
    this.descricao = descricao;
    this.duracaoMinutos = duracaoMinutos;
    this.valorReferencia = valorReferencia;
  }

  // RN043: duração inteira e positiva.
  validarDuracao() {
    return (
      Number.isInteger(this.duracaoMinutos) &&
      this.duracaoMinutos > 0
    );
  }

  // RN044: valor de referência não negativo.
  validarValor() {
    return (
      Number.isFinite(this.valorReferencia) &&
      this.valorReferencia >= 0
    );
  }
}
