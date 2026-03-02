const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const controller = require('../controllers/produtoController');

router.post('/', upload.single('imagem'), controller.criarProduto);
router.get('/', controller.listarProdutos);

module.exports = router;