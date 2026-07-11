// config/db.js
// Conexão com o PostgreSQL usando o driver "pg".
// A string de conexão vem da variável de ambiente DATABASE_URL
// (Render, Railway e outras plataformas fornecem isso automaticamente).

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false
});

pool.on('connect', () => {
  console.log('[DB] Conectado ao PostgreSQL');
});

pool.on('error', (err) => {
  console.error('[DB] Erro inesperado no pool de conexões:', err);
});

module.exports = pool;
