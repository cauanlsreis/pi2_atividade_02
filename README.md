# API de Games

## Descrição
API REST para gerenciar uma coleção de games, permitindo cadastro, consulta, atualização e remoção de jogos.

## Funcionalidades
- Criar um novo game
- Listar todos os games
- Buscar game por ID
- Atualizar game existente
- Deletar game por ID

## Middlewares
- `express.json()` para tratar JSON
- Middleware de erro centralizado para:
  - Validação de dados
  - IDs inválidos
  - Erros internos do servidor

## Como rodar o projeto
1. Clone o repositório
2. Instale as dependências: `npm install`
3. Crie um arquivo `.env` baseado no `.env.example`
4. Inicie o servidor: `npm start`


## Estrutura de Pastas
- `models/` - Schema do MongoDB
- `routes/` - Rotas da API
- `errors/` - Middleware de erro
- `db.js` - Conexão com o banco
- `index.js` - Inicialização do servidor

### Exemplo de conexão com o MongoDB Atlas
![Conexão com MongoDB Atlas](./img/mongoDB.png)

## Desafios
- Garantir tratamento de erros centralizado

---

## Exemplos de Requisições (Postman)

### POST /games
Criação de um novo game:
![POST /games](./img/post_postman.png)

### GET /games
Listagem de todos os games:
![GET /games](./img/get_postman.png)

### GET /games/:id
Buscar game por ID:
![GET /games/:id](./img/get_id_postman.png)

### PUT /games/:id
Atualizar dados de um game:
![PUT /games/:id](./img/put_postman.png)

### DELETE /games/:id
Remover um game:
![DELETE /games/:id](./img/delete_postman.png)

