import { ClienteService } from '../services/ClienteService.js';

import {
  cadastroClienteSchema,
  alterarClienteSchema,
  clienteIdSchema,
} from '../validators/clienteValidator.js';
import { validarDados } from '../validators/authValidator.js';


const clienteService = new ClienteService();

// Responsável por receber as requisições HTTP de clientes,
// validar os dados e encaminhar as operações ao ClienteService.
export class ClienteController {
  async cadastrar(req, res, next) {
    try {
      const dados = validarDados(
        cadastroClienteSchema,
        req.body
      );

      const cliente = await clienteService.cadastrar(
        req.usuario.empresaId,
        dados
      );

      return res.status(201).json(cliente);

    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const clientes = await clienteService.listar(
        req.usuario.empresaId
      );

      return res.status(200).json(clientes);

    } catch (error) {
      next(error);
    }
  }

  async consultar(req, res, next) {
    try {
      const clienteId = validarDados(
        clienteIdSchema,
        req.params.id
      );

      const cliente = await clienteService.consultar(
        req.usuario.empresaId,
        clienteId
      );

      return res.status(200).json(cliente);

    } catch (error) {
      next(error);
    }
  }

  async alterar(req, res, next) {
    try {
      const clienteId = validarDados(
        clienteIdSchema,
        req.params.id
      );
  
      const dados = validarDados(
        alterarClienteSchema,
        req.body
      );
  
      const cliente = await clienteService.alterar(
        req.usuario.empresaId,
        clienteId,
        dados
      );
  
      return res.status(200).json(cliente);
  
    } catch (error) {
      next(error);
    }
  }

  async excluir(req, res, next) {
    try {
      const clienteId = validarDados(
        clienteIdSchema,
        req.params.id
      );
  
      await clienteService.excluir(
        req.usuario.empresaId,
        clienteId
      );
  
      return res.status(204).end();
  
    } catch (error) {
      next(error);
    }
  }
}
