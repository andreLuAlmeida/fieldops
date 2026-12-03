
import { EmpresaService } from '../services/EmpresaService.js';

import {
  cadastroEmpresaSchema,
  validarDados,
} from '../validators/authValidator.js';

const empresaService = new EmpresaService();

// Responsável por receber as requisições HTTP relacionadas à empresa,
// validar os dados, acionar o EmpresaService e retornar as respostas.
export class EmpresaController {
  async cadastrar(req, res, next) {
    try {
      const dados = validarDados(
        cadastroEmpresaSchema,
        req.body
      );

      const resultado =
        await empresaService.cadastrar(dados);

      return res.status(201).json(resultado);

    } catch (error) {
      next(error);
    }
  }
}
