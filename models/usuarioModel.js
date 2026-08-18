const db = require('../database');
module.exports = {
  // Insere um novo usuário na tabela usando SQL
  salvar: (nome, callback) => {
    const query = `INSERT INTO usuarios (nome) VALUES (?)`;
    // O caractere '?' previne ataques de injeção de SQL (SQL Injection)
    db.run(query, [nome], function (err) {
      if (err) {
        return callback(err, null);
      }
      // 'this.lastID' retorna o ID numérico gerado automaticamente pelo SQLite
      callback(null, { id: this.lastID, nome });
    });
  },
  // Busca todos os registros da tabela 'usuarios'
  listarTodos: (callback) => {
    const query = `SELECT * FROM usuarios ORDER BY id DESC`;
    db.all(query, [], (err, rows) => {
      if (err) {
        return callback(err, null);
      }
      // 'rows' contém um array de objetos [{ id: 1, nome: 'Ana' }, ...]
      callback(null, rows);
    });
  }
};