const express = require('express');
const router = express.Router();
const diarioController = require('../controllers/diarioController')

router.get('/', diarioController.listarDiarios);
router.get('/:id', diarioController.listarDiario);
router.post('/', diarioController.criarDiario);
router.put('/:id', diarioController.editarDiario);
router.delete('/:id', diarioController.deletarDiario);

module.exports = router;