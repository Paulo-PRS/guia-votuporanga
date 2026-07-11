// routes/eventos.js
const express = require('express');
const pool = require('../config/db');
const autenticar = require('../config/authMiddleware');

const router = express.Router();

// GET /api/eventos
router.get('/', async (req, res) => {
  try {
    const resultado = await pool.query(
      `SELECT e.*, l.nome AS local_nome
       FROM eventos e
       LEFT JOIN locais l ON l.id = e.local_id
       ORDER BY e.data_hora ASC`
    );
    res.json(resultado.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar eventos.' });
  }
});

// POST /api/eventos (requer login)
router.post('/', autenticar, async (req, res) => {
  const { local_id, nome, descricao, data_hora, custo, contato } = req.body;

  if (!nome || !data_hora) {
    return res.status(400).json({ erro: 'Nome e data/hora são obrigatórios.' });
  }

  const agora = new Date();
  if (new Date(data_hora) <= agora) {
    return res.status(400).json({ erro: 'A data do evento deve ser no futuro.' });
  }

  try {
    const resultado = await pool.query(
      `INSERT INTO eventos (local_id, nome, descricao, data_hora, custo, contato, criado_por)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [local_id || null, nome, descricao, data_hora, custo, contato, req.usuario.id]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao criar evento.' });
  }
});

// DELETE /api/eventos/:id (requer login)
router.delete('/:id', autenticar, async (req, res) => {
  try {
    const resultado = await pool.query('DELETE FROM eventos WHERE id = $1 RETURNING id', [req.params.id]);
    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Evento não encontrado.' });
    }
    res.json({ sucesso: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao remover evento.' });
  }
});

module.exports = router;
