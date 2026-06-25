// Rotas de localização
// Permite salvar e listar as localizações registradas pelo usuário
const express = require('express');
const router = express.Router();

const {
  listarLocalizacoes,
  salvarLocalizacao
} = require('../controllers/localizacaoController');

// GET /localizacoes — lista todas as localizações salvas
router.get('/', listarLocalizacoes);

// POST /localizacoes — salva uma nova localização do usuário
router.post('/', salvarLocalizacao);

module.exports = router;