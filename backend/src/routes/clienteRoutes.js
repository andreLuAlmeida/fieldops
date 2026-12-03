import { Router } from 'express';
import { ClienteController } from '../controllers/ClienteController.js';

import {
  autenticarUsuario,
  autorizarPerfis,
} from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new ClienteController();

// Responsável por definir as rotas HTTP de clientes
// e aplicar os controles de autenticação e autorização.

// RN017 e RN024: acesso exclusivo do administrador.
router.use(autenticarUsuario);
router.use(autorizarPerfis('ADMIN'));

router.post('/', controller.cadastrar);

router.get('/', controller.listar);

router.get('/:id', controller.consultar);

router.put('/:id', controller.alterar);

router.delete('/:id', controller.excluir);

export default router;
