// config/seed.js
// Roda o schema.sql (cria as tabelas) e depois o seed.sql (popula os dados iniciais).
// Uso: npm run seed

const fs = require('fs');
const path = require('path');
const pool = require('./db');

async function run() {
  try {
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');

    console.log('[SEED] Criando tabelas...');
    await pool.query(schema);

    console.log('[SEED] Inserindo dados iniciais...');
    await pool.query(seed);

    console.log('[SEED] Concluído com sucesso!');
  } catch (err) {
    console.error('[SEED] Erro ao popular o banco:', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

run();
