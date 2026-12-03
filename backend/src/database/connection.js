
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

// Pool compartilhado de conexões com o PostgreSQL.
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (error) => {
  console.error(
    'Erro inesperado no pool PostgreSQL:',
    error.message
  );
});

// Verifica a disponibilidade do banco de dados.
export async function testConnection() {
  const result = await pool.query(
    'SELECT current_database() AS database, NOW() AS connected_at'
  );

  return result.rows[0];
}
