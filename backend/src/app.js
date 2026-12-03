import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { testConnection } from './database/connection.js';

import empresaRoutes from './routes/empresaRoutes.js';
import authRoutes from './routes/authRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import tecnicoRoutes from './routes/tecnicoRoutes.js';
import servicoRoutes from './routes/servicoRoutes.js';
import ordemServicoRoutes from './routes/ordemServicoRoutes.js';

import { errorMiddleware } from './middlewares/errorMiddleware.js';

const app = express();

// Configurações de segurança.
app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}));

// Permite receber requisições com dados em JSON.
app.use(express.json({ limit: '1mb' }));

// Endpoint para verificar a disponibilidade da API e do banco.
app.get('/api/health', async (req, res) => {
  try {
    await testConnection();

    return res.status(200).json({
      status: 'ok',
      service: 'FieldOps API',
      database: 'connected',
    });
  } catch {
    return res.status(503).json({
      status: 'error',
      database: 'unavailable',
    });
  }
});

// Rotas da aplicação.
app.use('/api/empresas', empresaRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/tecnicos', tecnicoRoutes);
app.use('/api/servicos', servicoRoutes);
app.use('/api/ordens', ordemServicoRoutes);

// Tratamento de rotas inexistentes.
app.use((req, res) => {
  return res.status(404).json({
    message: 'Rota não encontrada.',
  });
});

// Tratamento centralizado de erros.
app.use(errorMiddleware);

export default app;