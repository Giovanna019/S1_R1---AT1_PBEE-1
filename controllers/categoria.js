const db = require('../database');

exports.criarCategoria = async (req, res) => {
  const { descricaoCategoria } = req.body;

  await db.execute(
    "INSERT INTO categoria (descricaoCategoria) VALUES (?)",
    [descricaoCategoria]
  );

  res.json({ message: "Categoria criada com sucesso" });
};