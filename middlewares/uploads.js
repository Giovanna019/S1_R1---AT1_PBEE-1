const express = require('express');
const cors = require('cors');
const path = require('path');

const produtoRoutes = require('./src/routes/produtoRoutes');
const categoriaRoutes = require('./src/routes/categoriaRoutes');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/produtos', produtoRoutes);
app.use('/categorias', categoriaRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});