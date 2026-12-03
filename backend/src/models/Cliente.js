import { Empresa } from './Empresa.js';

// Responsável por representar a entidade Cliente
// e validar seus documentos conforme o tipo de pessoa.
export class Cliente {
  constructor({
    id = null,
    empresaId,
    tipo,
    nome,
    documento,
    email = null,
    telefone = null,
  }) {
    this.id = id;
    this.empresaId = empresaId;
    this.tipo = tipo;
    this.nome = nome;
    this.documento = documento;
    this.email = email;
    this.telefone = telefone;
  }

  // RN019, RN020 e RN021: validar documento conforme o tipo.
  validarDocumento() {
    if (this.tipo === 'PF') {
      return Cliente.validarCpf(this.documento);
    }

    if (this.tipo === 'PJ') {
      return Empresa.validarCnpj(this.documento);
    }

    return false;
  }

  static validarCpf(cpf) {
    const documento = String(cpf).replace(/\D/g, '');

    if (documento.length !== 11) {
      return false;
    }

    if (/^(\d)\1+$/.test(documento)) {
      return false;
    }

    const calcularDigito = (base, pesoInicial) => {
      let soma = 0;

      for (let i = 0; i < base.length; i++) {
        soma += Number(base[i]) * (pesoInicial - i);
      }

      const resto = (soma * 10) % 11;

      return resto === 10 ? 0 : resto;
    };

    const primeiroDigito = calcularDigito(
      documento.slice(0, 9),
      10
    );

    const segundoDigito = calcularDigito(
      documento.slice(0, 9) + primeiroDigito,
      11
    );

    return documento.slice(-2) ===
      `${primeiroDigito}${segundoDigito}`;
  }


  // RN028 e RN029: empresa e tipo permanecem inalterados.
  atualizarDados(nome, documento, email, telefone) {
    this.nome = nome;
    this.documento = documento;
    this.email = email;
    this.telefone = telefone;
  }
}
