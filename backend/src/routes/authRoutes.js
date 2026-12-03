import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';

import {
  autenticarUsuario,
} from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new AuthController();

// Responsável por definir as rotas de autenticação
// e associá-las aos respectivos middlewares e controllers.
router.post('/login', controller.autenticar);

router.post(
  '/logout',
  autenticarUsuario,
  controller.encerrarSessao
);

router.put(
  '/senha',
  autenticarUsuario,
  controller.alterarSenha
);

router.get(
  '/sessao',
  autenticarUsuario,
  controller.consultarSessao
);

export default router;
