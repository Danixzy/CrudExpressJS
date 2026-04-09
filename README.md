### rotas:

### postar produto
post http://localhost:3000/api/produtos

body: { "nome": "Teclado Normal", "descricao": "Teclado com switchs", "preco": 250.00, "status": "INATIVO" }

caso faltar algum campo, acusa erro de obrigatoriedade

### fazer listagem de produtos
get http://localhost:3000/api/produtos

### buscar produto pelo id
get http://localhost:3000/api/produtos/1

caso colocar um id que nao tem acusa erro

### atualizar produto
put http://localhost:3000/api/produtos/1

caso falte algum campo vai causar erro de obrigatóriedade

body:{ "nome": "Teclado Normal", "descricao": "Teclado com switchs", "preco": 250.00, "status": "INATIVO" }

### deletar produto
delete http://localhost:3000/api/produtos/1

caso o id não existir vai causar erro de produto nao encontrado