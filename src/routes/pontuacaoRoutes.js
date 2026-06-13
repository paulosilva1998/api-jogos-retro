const express = require('express');
const router = express.Router();
const controller = require('../controllers/pontuacaoController');

router.post('/pontuacoes', controller.registrarPontuacao);
router.get('/ranking/:idJogo', controller.listarRanking);

module.exports = router;