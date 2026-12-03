import { Usuario } from './Usuario.js';

// Responsável por representar o usuário técnico
// e seus atributos profissionais específicos.

export class Tecnico extends Usuario {
  constructor(dados) {
    super(dados);

    this.idTecnico = dados.idTecnico ?? null;
    this.telefone = dados.telefone ?? null;
    this.criadoEm = dados.criadoEm ?? null;
  }

  obterPerfil() {
    return 'TECNICO';
  }
}