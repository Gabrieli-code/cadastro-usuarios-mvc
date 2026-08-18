const sqlite3 = require('sqlite3').verbose();
// Conecta ao arquivo 'banco.db'. Se ele não existir, o SQLite cria automaticamente.
const db = new sqlite3.Database('./banco.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados SQLite:', err.message);
  } else {
    console.log('Conectado com sucesso ao banco de dados SQLite!');
  }
});
// Executa comandos de inicialização da estrutura SQL
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL
    )
  `);
});
module.exports = db;