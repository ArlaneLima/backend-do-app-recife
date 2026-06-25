// Rotas de favoritos
// Permite salvar, listar e remover medicamentos favoritos do usuário
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Caminho do arquivo onde os favoritos são persistidos
const filePath = path.join(__dirname, '../data/favoritos.json');

// GET /favoritos — lista todos os medicamentos favoritos salvos
router.get('/', (req, res) => {
  const favoritos = JSON.parse(fs.readFileSync(filePath));
  res.json(favoritos);
});

// POST /favoritos — salva um novo medicamento como favorito
router.post('/', (req, res) => {
  const favoritos = JSON.parse(fs.readFileSync(filePath));

  // Cria um id único baseado no timestamp
  const novo = { id: Date.now(), ...req.body };
  favoritos.push(novo);

  fs.writeFileSync(filePath, JSON.stringify(favoritos));
  res.json(novo);
});

// DELETE /favoritos/:id — remove um medicamento dos favoritos pelo id
router.delete('/:id', (req, res) => {
  let favoritos = JSON.parse(fs.readFileSync(filePath));

  // Filtra removendo o favorito com o id correspondente
  favoritos = favoritos.filter(f => f.id !== Number(req.params.id));

  fs.writeFileSync(filePath, JSON.stringify(favoritos));
  res.json({ mensagem: 'Removido com sucesso' });
});

module.exports = router;