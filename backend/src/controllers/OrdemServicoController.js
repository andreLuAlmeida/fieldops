// Responsável pelas requisições HTTP de ordens
// de serviço e execução de atendimentos.

import { OrdemServicoService } from '../services/OrdemServicoService.js';

import {
  ordemServicoSchema,
  ordemIdSchema,
} from '../validators/ordemServicoValidator.js';

import { validarDados } from '../validators/authValidator.js';

const service = new OrdemServicoService();

export class OrdemServicoController {
  async cadastrar(req, res, next) {
    try {
      const dados = validarDados(
        ordemServicoSchema,
        req.body
      );

      const ordem = await service.cadastrar(
        req.usuario,
        dados
      );

      return res.status(201).json(ordem);

    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const ordens = await service.listar(req.usuario);

      return res.status(200).json(ordens);

    } catch (error) {
      next(error);
    }
  }

  async consultar(req, res, next) {
    try {
      const id = validarDados(
        ordemIdSchema,
        req.params.id
      );

      const ordem = await service.consultar(
        req.usuario,
        id
      );

      return res.status(200).json(ordem);

    } catch (error) {
      next(error);
    }
  }

  async alterar(req, res, next) {
    try {
      const id = validarDados(
        ordemIdSchema,
        req.params.id
      );

      const dados = validarDados(
        ordemServicoSchema,
        req.body
      );

      const ordem = await service.alterar(
        req.usuario,
        id,
        dados
      );

      return res.status(200).json(ordem);

    } catch (error) {
      next(error);
    }
  }

  async excluir(req, res, next) {
    try {
      const id = validarDados(
        ordemIdSchema,
        req.params.id
      );

      await service.excluir(req.usuario, id);

      return res.status(204).send();

    } catch (error) {
      next(error);
    }
  }

  async iniciar(req, res, next) {
    try {
      const id = validarDados(
        ordemIdSchema,
        req.params.id
      );

      const ordem = await service.iniciar(
        req.usuario,
        id
      );

      return res.status(200).json(ordem);

    } catch (error) {
      next(error);
    }
  }

  async concluir(req, res, next) {
    try {
      const id = validarDados(
        ordemIdSchema,
        req.params.id
      );

      const ordem = await service.concluir(
        req.usuario,
        id
      );

      return res.status(200).json(ordem);

    } catch (error) {
      next(error);
    }
  }
}