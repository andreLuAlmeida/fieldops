import { Cliente } from '../models/Cliente.js';

import { ClienteRepository } from '../repositories/ClienteRepository.js';
import { OrdemServicoRepository } from '../repositories/OrdemServicoRepository.js';

import { AppError } from '../errors/AppError.js';

// Responsável por executar as regras de negócio do CRUD de clientes.

export class ClienteService {
  constructor() {
    this.clienteRepository = new ClienteRepository();
    this.ordemServicoRepository = new OrdemServicoRepository();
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

  // RF007: alterar os dados de um cliente existente.
  async alterar(empresaId, clienteId, dados) {
    const cliente = await this.consultar(
      empresaId,
      clienteId
    );
  
    // RN029: não permitir alteração do tipo do cliente.
    if (dados.tipo && dados.tipo !== cliente.tipo) {
      throw new AppError(
        'Não é permitido alterar o tipo do cliente.',
        400
      );
    }
  
    cliente.atualizarDados(
      dados.nome.trim(),
      dados.documento.replace(/\D/g, ''),
      dados.email?.trim().toLowerCase() || null,
      dados.telefone?.trim() || null
    );
  
    if (!cliente.validarDocumento()) {
      throw new AppError(
        'CPF ou CNPJ inválido.',
        400
      );
    }
  
    const existente =
      await this.clienteRepository.buscarPorDocumento(
        empresaId,
        cliente.documento
      );
  
    this.verificarDuplicidade(cliente.id, existente);
  
    try {
      const atualizado =
        await this.clienteRepository.atualizar(cliente);
  
      if (!atualizado) {
        throw new AppError(
          'Cliente não encontrado.',
          404
        );
      }
  
      return atualizado;
  
    } catch (error) {
      if (error.code === '23505') {
        throw new AppError(
          'Já existe um cliente com este documento.',
          409
        );
      }
  
      throw error;
    }
  }

  // RF008: excluir cliente sem ordens de serviço vinculadas.
  async excluir(empresaId, clienteId) {
    await this.consultar(empresaId, clienteId);
  
    const possuiOrdens =
      await this.ordemServicoRepository.existePorCliente(
        empresaId,
        clienteId
      );
  
    if (possuiOrdens) {
      throw new AppError(
        'Não é possível excluir um cliente com ordens de serviço.',
        409
      );
    }
  
    try {
      const excluido =
        await this.clienteRepository.excluir(
          empresaId,
          clienteId
        );
      
      if (!excluido) {
        throw new AppError(
          'Cliente não encontrado.',
          404
        );
      }
  
    } catch (error) {
      if (error.code === '23503') {
        throw new AppError(
          'Cliente possui registros vinculados.',
          409
        );
      }
  
      throw error;
    }
  }
}
