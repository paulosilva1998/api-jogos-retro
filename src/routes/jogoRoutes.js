const express = require('express');
const router = express.Router();
const jogoController = require('../controllers/jogoController');
const pontuacaoController = require('../controllers/pontuacaoController'); 

router.get('/populares', pontuacaoController.listarPopulares); 

router.get('/', jogoController.listarTodos);
router.get('/:id', jogoController.buscarPorId);
router.post('/', jogoController.criar);
router.put('/:id', jogoController.atualizar);
router.delete('/:id', jogoController.excluir);

module.exports = router;