// Controller de localização
// Responsável por ler e escrever as localizações no arquivo JSON
const fs = require('fs');

// Caminho do arquivo onde as localizações são persistidas
const caminho = './data/localizacoes.json';

// Lê e retorna todas as localizações salvas
function listarLocalizacoes(req, res) {
  const dados = JSON.parse(fs.readFileSync(caminho));
  res.json(dados);
}

// Recebe uma nova localização e adiciona ao arquivo JSON
function salvarLocalizacao(req, res) {
  const dados = JSON.parse(fs.readFileSync(caminho));

  // Adiciona a nova localização à lista
  dados.push(req.body);

  // Salva o arquivo atualizado
  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));

  res.status(201).json({
    mensagem: 'Salvo com sucesso'
  });
}

module.exports = {
  listarLocalizacoes,
  salvarLocalizacao
};