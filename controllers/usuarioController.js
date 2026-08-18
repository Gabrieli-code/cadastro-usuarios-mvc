const usuarioModel = require('../models/usuarioModel');
module.exports = {
  // Lida com a gravação de um novo usuário enviado via formulário
  gravarUsuario: (req, res) => {
    const { nome } = req.body; // Extrai a propriedade 'nome' do corpo da requisição JSON
    // Validação básica do dado recebido
    if (!nome || nome.trim() === '') {
      return res.status(400).json({ erro: 'O campo nome é obrigatório!' });
    }
    // Chama a função do Model para salvar no SQLite
    usuarioModel.salvar(nome, (err) => {
      if (err) {
        return res.status(500).json({ erro: 'Erro interno ao gravar no banco.' });
      }
      // Após salvar com sucesso, busca a lista atualizada para responder à View
      usuarioModel.listarTodos((err, usuarios) => {
        if (err) {
          return res.status(500).json({ erro: 'Erro ao listar usuários.' });
        }
        return res.json(usuarios);
      });
    });
  },
  // Lida com a busca inicial de usuários
  listarUsuarios: (req, res) => {
    usuarioModel.listarTodos((err, usuarios) => {
      if (err) {
        return res.status(500).json({ erro: 'Erro ao buscar usuários do banco.' });
      }
      return res.json(usuarios);
    });
  }
}