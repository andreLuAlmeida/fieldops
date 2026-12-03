import { Servico } from '../models/Servico.js';
import { ServicoRepository } from '../repositories/ServicoRepository.js';
import { AppError } from '../errors/AppError.js';

// Responsável pelas regras de negócio relacionadas
// ao cadastro e à consulta dos serviços da empresa.

export class ServicoService {
  constructor() {
    this.servicoRepository = new ServicoRepository();
  }

  // RF011: cadastrar serviço.
  async cadastrar(empresaId, dados) {
    // RN041: vincular o serviço à empresa.
    const servico = new Servico({
      empresaId,
      nome: dados.nome.trim(),
      descricao: dados.descricao?.trim() || null,
      duracaoMinutos: dados.duracaoMinutos,
      valorReferencia: dados.valorReferencia,
    });

    if (!servico.validarDuracao()) {
      throw new AppError(
        'Informe uma duração positiva.',
        400
      );
    }

    if (!servico.validarValor()) {
      throw new AppError(
        'Informe um valor de referência válido.',
        400
      );
    }

    // RN042: impedir nomes duplicados na empresa.
    if (await this.servicoRepository.existeNome(
      empresaId,
      servico.nome
    )) {
      throw new AppError(
        'Já existe um serviço com este nome.',
        409
      );
    }

    try {
      return await this.servicoRepository.inserir(
        servico
      );

    } catch (error) {
      if (error.code === '23505') {
        throw new AppError(
          'Já existe um serviço com este nome.',
          409
        );
      }

      throw error;
    }
  }

  // RF012: listar serviços da empresa.
  async listar(empresaId) {
    return this.servicoRepository.listar(empresaId);
  }

  // RF012 e RN047: consultar detalhes do serviço.
  async consultar(empresaId, servicoId) {
    const servico =
      await this.servicoRepository.buscarPorId(
        empresaId,
        servicoId
      );

    if (!servico) {
      throw new AppError(
        'Serviço não encontrado.',
        404
      );
    }

    return servico;
  }
}
