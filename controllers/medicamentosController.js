async function listarMedicamentos(req, res) {

  try {

    const response = await fetch(
      'COLOCAREMOS_A_URL_DO_CSV_AQUI'
    );

    const dados = await response.text();

    res.send(dados);

  } catch (error) {

    res.status(500).json({
      erro: error.message
    });

  }
}

module.exports = {
  listarMedicamentos
};