const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoriaController');

router.post('/', controller.criarCategoria);

module.exports = router;