const express = require('express');
const app = express();
const usuarioController = require('./controllers/usuarioController');
// Middleware para permitir que o Express entenda requisições enviadas em formato JSON
app.use(express.json());
// Middleware para servir os arquivos estáticos (HTML, CSS, JS) da pasta public
app.use(express.static('public'));
// ROTAS DA APLICAÇÃO (API)
// 1. Rota GET para listar usuários
app.get('/usuarios', usuarioController.listarUsuarios);
// 2. Rota POST para gravar um novo usuário
app.post('/salvar', usuarioController.gravarUsuario);
// Inicia o servidor escutando a porta 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`Servidor rodando com sucesso!`);
  console.log(`Acesse no seu navegador: http://localhost:${PORT}`);
  console.log(`===================================================`);
})