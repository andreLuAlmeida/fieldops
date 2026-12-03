// Responsável por executar as regras de negócio
// relacionadas ao cadastro e à consulta de clientes.

import { Cliente } from '../models/Cliente.js';
import { ClienteRepository } from '../repositories/ClienteRepository.js';
import { AppError } from '../errors/AppError.js';

export class ClienteService {
  constructor() {
    this.clienteRepository = new ClienteRepository();
  }

  verificarDuplicidade(clienteId, clienteEncontrado) {
    if (
      clienteEncontrado &&
      clienteEncontrado.id !== clienteId
    ) {
      throw new AppError(
        'Já existe um cliente com este documento.',
        409
      );
    }
  }

  // RF005: cadastrar cliente.
  async cadastrar(empresaId, dados) {
    const cliente = new Cliente({
      empresaId,
      tipo: dados.tipo,
      nome: dados.nome.trim(),
      documento: dados.documento.replace(/\D/g, ''),
      email: dados.email?.trim().toLowerCase() || null,
      telefone: dados.telefone?.trim() || null,
    });

    if (!cliente.validarDocumento()) {
      throw new AppError(
        'CPF ou CNPJ inválido.',
        400
      );
    }

    // RN022: documento único dentro da empresa.
    const existente =
      await this.clienteRepository.buscarPorDocumento(
        empresaId,
        cliente.documento
      );

    this.verificarDuplicidade(null, existente);

    try {
      return await this.clienteRepository.inserir(cliente);
    } catch (error) {
      // Proteção contra cadastros duplicados concorrentes.
      if (error.code === '23505') {
        throw new AppError(
          'Já existe um cliente com este documento.',
          409
        );
      }

      throw error;
    }
  }

  // RF006: listar clientes da empresa.
  async listar(empresaId) {
    return this.clienteRepository.listar(empresaId);
  }

  // RF006: consultar um cliente específico.
  async consultar(empresaId, clienteId) {
    const cliente =
      await this.clienteRepository.buscarPorId(
        empresaId,
        clienteId
      );

    if (!cliente) {
      throw new AppError(
        'Cliente não encontrado.',
        404
      );
    }

    return cliente;
  }
}
