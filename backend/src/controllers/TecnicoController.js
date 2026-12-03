import { TecnicoService } from '../services/TecnicoService.js';

import {
  cadastroTecnicoSchema,
  tecnicoIdSchema,
} from '../validators/tecnicoValidator.js';

import { validarDados } from '../validators/authValidator.js';

const tecnicoService = new TecnicoService();

export class TecnicoController {
  async cadastrar(req, res, next) {
    try {
      const dados = validarDados(
        cadastroTecnicoSchema,
        req.body
      );

      const tecnico = await tecnicoService.cadastrar(
        req.usuario.empresaId,
        dados
      );

      return res.status(201).json(tecnico);

    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const tecnicos = await tecnicoService.listar(
        req.usuario.empresaId
      );

      return res.status(200).json(tecnicos);

    } catch (error) {
      next(error);
    }
  }

  async consultar(req, res, next) {
    try {
      const tecnicoId = validarDados(
        tecnicoIdSchema,
        req.params.id
      );

      const tecnico = await tecnicoService.consultar(
        req.usuario.empresaId,
        tecnicoId
      );

      return res.status(200).json(tecnico);

    } catch (error) {
      next(error);
    }
  }
}
