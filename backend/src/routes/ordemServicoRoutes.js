import { Router } from 'express';

import { OrdemServicoController } from '../controllers/OrdemServicoController.js';

import {
  autenticarUsuario,
  autorizarPerfis,
} from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new OrdemServicoController();

router.use(autenticarUsuario);

// Responsável pelas rotas de ordens de serviço
// e pelo controle de acesso de cada perfil.

router.post(
  '/',
  autorizarPerfis('ADMIN'),
  controller.cadastrar
);

router.get(
  '/',
  autorizarPerfis('ADMIN', 'TECNICO'),
  controller.listar
);

router.get(
  '/:id',
  autorizarPerfis('ADMIN', 'TECNICO'),
  controller.consultar
);

router.put(
  '/:id',
  autorizarPerfis('ADMIN'),
  controller.alterar
);

router.delete(
  '/:id',
  autorizarPerfis('ADMIN'),
  controller.excluir
);

router.patch(
  '/:id/iniciar',
  autorizarPerfis('TECNICO'),
  controller.iniciar
);

router.patch(
  '/:id/concluir',
  autorizarPerfis('TECNICO'),
  controller.concluir
);

export default router;