const db = require('../database');

exports.criarProduto = async (req, res) => {
  const { idCategoria, nomeProduto, valorProduto } = req.body;

  const imagem = req.file ? req.file.filename : null;

  await db.execute(
    `INSERT INTO produto (idCategoria, nomeProduto, valorProduto, vinculoImagem)
     VALUES (?, ?, ?, ?)`,
    [idCategoria, nomeProduto, valorProduto, imagem]
  );

  res.json({ message: "Produto criado com imagem" });
};

exports.listarProdutos = async (req, res) => {
  const [rows] = await db.execute(
    `SELECT p.*, c.descricaoCategoria
     FROM produto p
     JOIN categoria c ON p.idCategoria = c.idCategoria`
  );

  res.json(rows);
};