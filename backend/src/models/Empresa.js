
export class Empresa {
  constructor({ id = null, nome, cnpj, criadoEm = null }) {
    this.id = id;
    this.nome = nome;
    this.cnpj = cnpj;
    this.criadoEm = criadoEm;
  }

  // RN001: validação dos dígitos verificadores do CNPJ.
  static validarCnpj(cnpj) {
    const documento = String(cnpj).replace(/\D/g, '');

    if (documento.length !== 14) {
      return false;
    }

    if (/^(\d)\1+$/.test(documento)) {
      return false;
    }

    const calcularDigito = (base, pesos) => {
      const soma = pesos.reduce(
        (total, peso, indice) =>
          total + Number(base[indice]) * peso,
        0
      );

      const resto = soma % 11;

      return resto < 2 ? 0 : 11 - resto;
    };

    const primeiroDigito = calcularDigito(
      documento.slice(0, 12),
      [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    const segundoDigito = calcularDigito(
      documento.slice(0, 12) + primeiroDigito,
      [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    return documento.slice(-2) ===
      `${primeiroDigito}${segundoDigito}`;
  }
}
