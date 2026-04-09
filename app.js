const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const StatusProduto = {
  DISPONIVEL: 'DISPONIVEL',
  ESGOTADO: 'ESGOTADO',
  INATIVO: 'INATIVO',
};

const statusValidos = Object.values(StatusProduto);

let produtos = [];
let nextId = 1;

app.post('/api/produtos', (req, res) => {
  const { nome, descricao, preco, status } = req.body;

  if (!nome || !descricao || preco == null || !status) {
    return res.status(400).json({ error: 'nome, descricao, preco e status são obrigatórios' });
  }

  if (!statusValidos.includes(status)) {
    return res.status(400).json({ error: `invalido. Valores aceitos: ${statusValidos.join(', ')}` });
  }

  const produto = { id: nextId++, nome, descricao, preco, status };
  produtos.push(produto);

  return res.status(201).json(produto);
});

app.get('/api/produtos', (req, res) => {
  return res.status(200).json(produtos);
});

app.get('/api/produtos/:id', (req, res) => {
  const produto = produtos.find((p) => p.id === parseInt(req.params.id));

  if (!produto) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }

  return res.status(200).json(produto);
});

app.put('/api/produtos/:id', (req, res) => {
  const index = produtos.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }

  const { nome, descricao, preco, status } = req.body;

  if (!nome || !descricao || preco == null || !status) {
    return res.status(400).json({ error: 'nome, descricao, preco e status são obrigatórios' });
  }

  if (!statusValidos.includes(status)) {
    return res.status(400).json({ error: `invalido, valores aceitos: ${statusValidos.join(', ')}` });
  }

  produtos[index] = { ...produtos[index], nome, descricao, preco, status };

  return res.status(200).json(produtos[index]);
});

app.delete('/api/produtos/:id', (req, res) => {
  const index = produtos.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }

  produtos.splice(index, 1);

  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
