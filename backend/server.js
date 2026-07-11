// server.js
// Ponto de entrada da API do Guia do Cidadão de Votuporanga

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const locaisRoutes = require('./routes/locais');
const eventosRoutes = require('./routes/eventos');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Log simples de cada requisição (equivalente ao "Dev Console" do front)
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.json({ status: 'ok', mensagem: 'API do Guia de Votuporanga no ar 🚀' });
});

app.use('/api/locais', locaisRoutes);
app.use('/api/eventos', eventosRoutes);
app.use('/api/auth', authRoutes);

// Tratamento de rota não encontrada
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

app.listen(PORT, () => {
  console.log(`[API] Servidor rodando na porta ${PORT}`);
});
