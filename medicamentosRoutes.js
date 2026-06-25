// Rota de medicamentos
// Busca os dados diretamente da API do Portal de Dados Abertos da Cidade do Recife
// e repassa para o app mobile
const express = require('express');
const router = express.Router();

// GET /medicamentos — retorna lista de medicamentos disponíveis nas unidades de saúde do Recife
router.get('/', async (req, res) => {
  try {
    // Requisição para a API do Dados Recife
    const response = await fetch(
      'https://dados.recife.pe.gov.br/api/action/datastore_search?resource_id=537f0b95-4eb7-4912-9d7c-32caf9fd68ac&limit=250'
    );

    const data = await response.json();

    // Retorna apenas os registros (sem metadados da API)
    res.json(data.result.records);

  } catch (error) {
    res.status(500).json({
      erro: error.message
    });
  }
});

module.exports = router;