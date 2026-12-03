import { Router } from 'express';
import { EmpresaController } from '../controllers/EmpresaController.js';

const router = Router();
const controller = new EmpresaController();

// Responsável por definir as rotas HTTP relacionadas à empresa
// e encaminhar as requisições ao EmpresaController.
router.post('/', controller.cadastrar);

export default router;
