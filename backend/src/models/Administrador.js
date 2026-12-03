import { Usuario } from './Usuario.js';

// Responsável por representar o usuário
// com perfil administrativo do sistema.

export class Administrador extends Usuario {
  obterPerfil() {
    return 'ADMIN';
  }
}