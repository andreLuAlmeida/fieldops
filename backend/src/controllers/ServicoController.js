import { ServicoService } from '../services/ServicoService.js';

import {
  cadastroServicoSchema,
  servicoIdSchema,
} from '../validators/servicoValidator.js';

import { validarDados } from '../validators/authValidator.js';

const servicoService = new ServicoService();

// Responsável por receber requisições HTTP de serviços
// e encaminhar as operações ao ServicoService.

export class ServicoController {
  async cadastrar(req, res, next) {
    try {
      const dados = validarDados(
        cadastroServicoSchema,
        req.body
      );

      const servico = await servicoService.cadastrar(
        req.usuario.empresaId,
        dados
      );

      return res.status(201).json(servico);

    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const servicos = await servicoService.listar(
        req.usuario.empresaId
      );

      return res.status(200).json(servicos);

    } catch (error) {
      next(error);
    }
  }

  async consultar(req, res, next) {
    try {
      const servicoId = validarDados(
        servicoIdSchema,
        req.params.id
      );

      const servico = await servicoService.consultar(
        req.usuario.empresaId,
        servicoId
      );

      return res.status(200).json(servico);

    } catch (error) {
      next(error);
    }
  }
}
