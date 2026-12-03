// Responsável pelas regras de negócio das ordens,
// coordenando itens, reservas e transações.

import { pool } from '../database/connection.js';

import { OrdemServico } from '../models/OrdemServico.js';
import { ItemOrdem } from '../models/ItemOrdem.js';
import { ReservaAgenda } from '../models/ReservaAgenda.js';

import { OrdemServicoRepository } from '../repositories/OrdemServicoRepository.js';
import { ItemOrdemRepository } from '../repositories/ItemOrdemRepository.js';
import { ReservaAgendaRepository } from '../repositories/ReservaAgendaRepository.js';
import { ClienteRepository } from '../repositories/ClienteRepository.js';
import { TecnicoRepository } from '../repositories/TecnicoRepository.js';
import { ServicoRepository } from '../repositories/ServicoRepository.js';

import { AppError } from '../errors/AppError.js';

export class OrdemServicoService {
  criarRepositorios(connection = pool) {
    return {
      ordens: new OrdemServicoRepository(connection),
      itens: new ItemOrdemRepository(connection),
      reservas: new ReservaAgendaRepository(connection),
      clientes: new ClienteRepository(connection),
      tecnicos: new TecnicoRepository(connection),
      servicos: new ServicoRepository(connection),
    };
  }

  // NF002 e RN053: garantir atomicidade das operações.
  async executarTransacao(operacao) {
    const connection = await pool.connect();

    try {
      await connection.query('BEGIN');

      const repos = this.criarRepositorios(connection);

      const resultado = await operacao(repos);

      await connection.query('COMMIT');

      return resultado;

    } catch (error) {
      await connection.query('ROLLBACK');

      // Restrição de exclusão de intervalos no PostgreSQL.
      if (error.code === '23P01') {
        throw new AppError(
          'O técnico está indisponível no horário selecionado.',
          409
        );
      }

      if (error.code === '23503') {
        throw new AppError(
          'Um dos registros vinculados não está disponível.',
          409
        );
      }

      throw error;

    } finally {
      connection.release();
    }
  }

  // RN048: operações administrativas.
  exigirAdministrador(usuario) {
    if (usuario.perfil !== 'ADMIN') {
      throw new AppError('Operação não autorizada.', 403);
    }
  }

  exigirTecnico(usuario) {
    if (usuario.perfil !== 'TECNICO') {
      throw new AppError('Operação não autorizada.', 403);
    }
  }

  async buscarOrdem(repos, usuario, ordemId, bloquear = false) {
    const ordem = await repos.ordens.buscarPorId(
      usuario.empresaId,
      ordemId,
      bloquear
    );

    if (!ordem) {
      throw new AppError(
        'Ordem de serviço não encontrada.',
        404
      );
    }

    // RN058: verificar atribuição ao técnico autenticado.
    if (usuario.perfil === 'TECNICO') {
      const reserva = await repos.reservas.buscarPorOrdem(
        ordem.id
      );

      if (
        !reserva ||
        reserva.tecnicoUsuarioId !== usuario.id
      ) {
        throw new AppError(
          'Ordem de serviço não encontrada.',
          404
        );
      }
    }

    return ordem;
  }

  // RN049, RN050 e RN051: validar os registros vinculados.
  async prepararOrdem(repos, empresaId, dados, ordemId = null) {
    const cliente = await repos.clientes.buscarPorId(
      empresaId,
      dados.clienteId
    );

    if (!cliente) {
      throw new AppError('Cliente inválido.', 400);
    }

    const tecnico = await repos.tecnicos.buscarPorId(
      empresaId,
      dados.tecnicoId
    );

    if (!tecnico || !tecnico.estaAtivo()) {
      throw new AppError(
        'Selecione um técnico ativo da empresa.',
        400
      );
    }

    const reserva = new ReservaAgenda({
      tecnicoId: dados.tecnicoId,
      inicio: dados.inicio,
      fim: dados.fim,
    });

    if (!reserva.validarIntervalo()) {
      throw new AppError(
        'Intervalo de atendimento inválido.',
        400
      );
    }

    if (await repos.reservas.existeConflito(
      reserva,
      ordemId
    )) {
      throw new AppError(
        'O técnico está indisponível no horário selecionado.',
        409
      );
    }

    if (!dados.itens.length) {
      throw new AppError(
        'Adicione pelo menos um item.',
        400
      );
    }

    const itens = [];

    for (const dadosItem of dados.itens) {
      const servico = await repos.servicos.buscarPorId(
        empresaId,
        dadosItem.servicoId
      );

      if (!servico) {
        throw new AppError(
          'Serviço inválido.',
          400
        );
      }

      const item = new ItemOrdem(dadosItem);

      if (
        !item.validarQuantidade() ||
        !item.validarValorUnitario()
      ) {
        throw new AppError(
          'Quantidade ou valor unitário inválido.',
          400
        );
      }

      itens.push(item);
    }

    return { itens, reserva };
  }

  async apresentar(repos, ordem) {
    const cliente = await repos.clientes.buscarPorId(
      ordem.empresaId,
      ordem.clienteId
    );

    const itens = await repos.itens.listarPorOrdem(
      ordem.id
    );

    const reserva = await repos.reservas.buscarPorOrdem(
      ordem.id
    );

    return {
      id: ordem.id,
      empresaId: ordem.empresaId,
      clienteId: ordem.clienteId,
      clienteNome: cliente?.nome ?? '',
      endereco: ordem.endereco,
      observacoes: ordem.observacoes,
      status: ordem.status,
      criadoEm: ordem.criadoEm,
      iniciadoEm: ordem.iniciadoEm,
      concluidoEm: ordem.concluidoEm,
      itens,
      reserva,
    };
  }

  // RF013: cadastrar ordem, itens e reserva.
  async cadastrar(usuario, dados) {
    this.exigirAdministrador(usuario);

    return this.executarTransacao(async repos => {
      const preparado = await this.prepararOrdem(
        repos,
        usuario.empresaId,
        dados
      );

      const ordem = new OrdemServico({
        empresaId: usuario.empresaId,
        clienteId: dados.clienteId,
        endereco: dados.endereco,
        observacoes: dados.observacoes,
      });

      const cadastrada = await repos.ordens.inserir(
        ordem
      );

      for (const item of preparado.itens) {
        await repos.itens.inserir(
          cadastrada.id,
          item
        );
      }

      await repos.reservas.inserir(
        cadastrada.id,
        preparado.reserva
      );

      return this.apresentar(repos, cadastrada);
    });
  }

  // RF014 e RF017: consulta conforme o perfil.
  async listar(usuario) {
    const repos = this.criarRepositorios();

    const ordens = usuario.perfil === 'ADMIN'
      ? await repos.ordens.listar(usuario.empresaId)
      : await repos.ordens.listarPorTecnico(
        usuario.empresaId,
        usuario.id
      );

    return Promise.all(
      ordens.map(ordem => this.apresentar(repos, ordem))
    );
  }

  async consultar(usuario, ordemId) {
    const repos = this.criarRepositorios();

    const ordem = await this.buscarOrdem(
      repos,
      usuario,
      ordemId
    );

    return this.apresentar(repos, ordem);
  }

  // RF015: alterar ordem, itens e reserva.
  async alterar(usuario, ordemId, dados) {
    this.exigirAdministrador(usuario);

    return this.executarTransacao(async repos => {
      const ordem = await this.buscarOrdem(
        repos,
        usuario,
        ordemId,
        true
      );

      ordem.atualizarDados(
        dados.clienteId,
        dados.endereco,
        dados.observacoes
      );

      const preparado = await this.prepararOrdem(
        repos,
        usuario.empresaId,
        dados,
        ordemId
      );

      const atualizada = await repos.ordens.atualizar(
        ordem
      );

      await repos.itens.excluirPorOrdem(ordem.id);

      for (const item of preparado.itens) {
        await repos.itens.inserir(ordem.id, item);
      }

      const reserva = await repos.reservas.atualizar(
        ordem.id,
        preparado.reserva
      );

      if (!reserva) {
        throw new AppError(
          'Reserva da ordem não encontrada.',
          409
        );
      }

      return this.apresentar(repos, atualizada);
    });
  }

  // RF016: excluir ordem e registros dependentes.
  async excluir(usuario, ordemId) {
    this.exigirAdministrador(usuario);

    return this.executarTransacao(async repos => {
      const ordem = await this.buscarOrdem(
        repos,
        usuario,
        ordemId,
        true
      );

      if (!ordem.podeExcluir()) {
        throw new AppError(
          'Somente ordens sem execução podem ser excluídas.',
          409
        );
      }

      await repos.itens.excluirPorOrdem(ordem.id);
      await repos.reservas.excluirPorOrdem(ordem.id);

      await repos.ordens.excluir(
        usuario.empresaId,
        ordem.id
      );
    });
  }

  // RF018: iniciar atendimento.
  async iniciar(usuario, ordemId) {
    this.exigirTecnico(usuario);

    return this.executarTransacao(async repos => {
      const ordem = await this.buscarOrdem(
        repos,
        usuario,
        ordemId,
        true
      );

      ordem.iniciar();

      const atualizada = await repos.ordens.atualizar(
        ordem
      );

      return this.apresentar(repos, atualizada);
    });
  }

  // RF019: concluir atendimento.
  async concluir(usuario, ordemId) {
    this.exigirTecnico(usuario);

    return this.executarTransacao(async repos => {
      const ordem = await this.buscarOrdem(
        repos,
        usuario,
        ordemId,
        true
      );

      ordem.concluir();

      const atualizada = await repos.ordens.atualizar(
        ordem
      );

      return this.apresentar(repos, atualizada);
    });
  }
}