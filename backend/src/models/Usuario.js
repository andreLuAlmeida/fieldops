
import {
  hashPassword,
  comparePassword,
} from '../utils/password.js';

export class Usuario {
  constructor({
    id = null,
    empresaId,
    nome,
    email,
    senhaHash,
    ativo = true,
    avatarUrl = null,
  }) {
    this.id = id;
    this.empresaId = empresaId;
    this.nome = nome;
    this.email = email;
    this.senhaHash = senhaHash;
    this.ativo = ativo;
    this.avatarUrl = avatarUrl;
  }

  async verificarSenha(senha) {
    return comparePassword(senha, this.senhaHash);
  }

  estaAtivo() {
    return this.ativo;
  }

  // RN013, RN014 e RN015: validação e alteração da senha.
  async alterarSenha(senhaAtual, novaSenha) {
    const senhaValida = await this.verificarSenha(senhaAtual);

    if (!senhaValida) {
      return false;
    }

    if (!this.validarNovaSenha(novaSenha)) {
      return false;
    }

    if (await this.verificarSenha(novaSenha)) {
      return false;
    }

    this.senhaHash = await hashPassword(novaSenha);

    return true;
  }

  validarNovaSenha(senha) {
    return (
      typeof senha === 'string' &&
      senha.length >= 8 &&
      Buffer.byteLength(senha, 'utf8') <= 72
    );
  }

  atualizarAvatar(url) {
    this.avatarUrl = url;
  }

  obterPerfil() {
    throw new Error(
      'O método obterPerfil deve ser implementado.'
    );
  }

  // RN016: não expor a hash da senha na resposta da API.
  toJSON() {
    return {
      id: this.id,
      empresaId: this.empresaId,
      nome: this.nome,
      email: this.email,
      perfil: this.obterPerfil(),
      ativo: this.ativo,
      avatarUrl: this.avatarUrl,
    };
  }
}

export class Administrador extends Usuario {
  obterPerfil() {
    return 'ADMIN';
  }
}

export class Tecnico extends Usuario {
  constructor(dados) {
    super(dados);

    this.idTecnico = dados.idTecnico ?? null;
    this.telefone = dados.telefone ?? null;
  }

  obterPerfil() {
    return 'TECNICO';
  }
}
