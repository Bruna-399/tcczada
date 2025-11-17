const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'meubanco',
  port: 3306
});

db.connect((error) => {
  if (error) {
    console.log('Erro MySQL:', error.message);
  } else {
    console.log('Conectado ao MySQL!');
    
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS inscricoes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        telefone VARCHAR(20) NOT NULL,
        cidade VARCHAR(50) NOT NULL,
        estado VARCHAR(2) NOT NULL,
        tipo_cadastro VARCHAR(50) NOT NULL,
        mensagem TEXT,
        data_inscricao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    db.query(createTableSQL, (err) => {
      if (err) {
        console.log('Erro ao criar tabela:', err.message);
      } else {
        console.log('Tabela "inscricoes" verificada/criada!');
      }
    });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando!' });
});

app.post('/api/inscricoes', (req, res) => {
  const { nome, email, telefone, cidade, estado, tipo_cadastro, mensagem } = req.body;

  if (!nome || !email || !telefone || !cidade || !estado || !tipo_cadastro) {
    return res.status(400).json({
      success: false,
      error: 'Todos os campos obrigatórios devem ser preenchidos'
    });
  }

  const query = `
    INSERT INTO inscricoes 
    (nome, email, telefone, cidade, estado, tipo_cadastro, mensagem) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  
  const values = [nome, email, telefone, cidade, estado, tipo_cadastro, mensagem || ''];
  
  db.query(query, values, (error, results) => {
    if (error) {
      return res.status(500).json({ 
        success: false, 
        error: `Erro no banco: ${error.message}` 
      });
    }
    
    res.json({
      success: true,
      message: 'Cadastro realizado com sucesso!',
      id: results.insertId
    });
  });
});

app.get('/api/inscricoes', (req, res) => {
  const query = 'SELECT * FROM inscricoes ORDER BY data_inscricao DESC';
  
  db.query(query, (error, results) => {
    if (error) {
      return res.status(500).json({ 
        success: false, 
        error: `Erro ao buscar: ${error.message}` 
      });
    }
    
    res.json({
      success: true,
      total: results.length,
      inscricoes: results
    });
  });
});

app.listen(PORT, () => {
  console.log(`API rodando: http://localhost:${PORT}`);
});