// routes/locais.js
const express = require('express');
const pool = require('../config/db');
const autenticar = require('../config/authMiddleware');

const router = express.Router();

// GET /api/locais?categoria=Cultura
router.get('/', async (req, res) => {
  const { categoria } = req.query;
  try {
    const query = categoria
      ? { text: 'SELECT * FROM locais WHERE categoria = $1 ORDER BY nome', values: [categoria] }
      : { text: 'SELECT * FROM locais ORDER BY nome', values: [] };

    const resultado = await pool.query(query);
    res.json(resultado.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar locais.' });
  }
});

// GET /api/locais/:id
router.get('/:id', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM locais WHERE id = $1', [req.params.id]);
    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Local não encontrado.' });
    }
    res.json(resultado.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar local.' });
  }
});

// POST /api/locais (requer login)
router.post('/', autenticar, async (req, res) => {
  const {
    nome, categoria, endereco, latitude, longitude,
    descricao, horario, custo, contato, site_oficial, comodidades
  } = req.body;

  if (!nome || !categoria || !endereco) {
    return res.status(400).json({ erro: 'Nome, categoria e endereço são obrigatórios.' });
  }

  try {
    const resultado = await pool.query(
      `INSERT INTO locais
        (nome, categoria, endereco, latitude, longitude, descricao, horario, custo, contato, site_oficial, comodidades)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING *`,
      [nome, categoria, endereco, latitude || null, longitude || null, descricao, horario, custo, contato, site_oficial, comodidades || {}]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao criar local.' });
  }
});

module.exports = router;
