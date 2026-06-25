// Servidor backend do App Recife
// Responsável por intermediar a comunicação entre o app e a API do Dados Recife
// e por persistir as localizações e favoritos do usuário
const express = require('express');
const cors = require('cors');

// Importação das rotas
const localizacaoRoutes = require('./routes/localizacaoRoutes');
const medicamentosRoutes = require('./routes/medicamentosRoutes');
const favoritosRoutes = require('./routes/favoritosRoutes');

const app = express();

// Middlewares
app.use(cors());           // permite requisições do app React Native
app.use(express.json());   // permite receber JSON no corpo das requisições

// Rotas
app.use('/localizacoes', localizacaoRoutes); // GET e POST de localizações
app.use('/medicamentos', medicamentosRoutes); // GET de medicamentos da API do Dados Recife
app.use('/favoritos', favoritosRoutes);       // GET, POST e DELETE de favoritos

// Inicia o servidor na porta 3000
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});