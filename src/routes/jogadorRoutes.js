const express = require('express');
const router = express.Router();
const controller = require('../controllers/jogadorController');

router.get('/', controller.listarTodos);
router.post('/', controller.criar);

module.exports = router;