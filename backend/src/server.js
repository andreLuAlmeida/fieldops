
import 'dotenv/config';

import app from './app.js';
import { pool, testConnection } from './database/connection.js';

const PORT = Number(process.env.PORT || 3000);

// A API somente será iniciada se o banco estiver disponível.
try {
  await testConnection();

  app.listen(PORT, () => {
    console.log(`FieldOps API: http://localhost:${PORT}`);
    console.log('PostgreSQL conectado.');
  });
} catch (error) {
  console.error('Falha ao iniciar a API:', error.message);

  await pool.end();
  process.exitCode = 1;
}
