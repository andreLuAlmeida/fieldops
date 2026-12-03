import { Router } from 'express';

import { ServicoController } from '../controllers/ServicoController.js';

import {
  autenticarUsuario,
  autorizarPerfis,
} from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new ServicoController();

// Responsável por definir as rotas HTTP de serviços
// e aplicar os controles de acesso administrativo.

// RN040 e RN045: acesso exclusivo do administrador.
router.use(autenticarUsuario);
router.use(autorizarPerfis('ADMIN'));

router.post('/', controller.cadastrar);

router.get('/', controller.listar);

router.get('/:id', controller.consultar);

export default router;
