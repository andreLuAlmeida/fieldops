import { Router } from 'express';

import { TecnicoController } from '../controllers/TecnicoController.js';

import {
  autenticarUsuario,
  autorizarPerfis,
} from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new TecnicoController();

// Responsável por definir as rotas HTTP de técnicos
// e aplicar os controles de acesso administrativo.

// RN034 e RN038: acesso exclusivo do administrador.
router.use(autenticarUsuario);
router.use(autorizarPerfis('ADMIN'));

router.post('/', controller.cadastrar);

router.get('/', controller.listar);

router.get('/:id', controller.consultar);

export default router;
