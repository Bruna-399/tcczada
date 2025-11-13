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
  }
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'API funcionando!',
    database: 'Conectado'
  });
});

app.post('/api/inscricoes', (req, res) => {
  const { 
    nome, 
    email, 
    telefone, 
    cidade, 
    estado, 
    tipo_cadastro, 
    mensagem 
  } = req.body;
  
  const query = `
    INSERT INTO inscricoes 
    (nome, email, telefone, cidade, estado, tipo_cadastro, mensagem) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, [
    nome, email, telefone, cidade, estado, tipo_cadastro, mensagem
  ], (error, results) => {
    if (error) {
      console.log('Erro ao salvar:', error);
      return res.json({ 
        success: false, 
        error: 'Erro ao salvar inscrição' 
      });
    }
    
    res.json({
      success: true,
      message: ' Cadastro realizado com sucesso!',
      id: results.insertId
    });
  });
});

app.get('/api/inscricoes', (req, res) => {
  const query = 'SELECT * FROM inscricoes ORDER BY id DESC';
  
  db.query(query, (error, results) => {
    if (error) {
      return res.json({ error: 'Erro ao buscar inscrições' });
    }
    
    res.json({
      success: true,
      total: results.length,
      inscricoes: results
    });
  });
});

app.delete('/api/inscricoes/:id', (req, res) => {
  const { id } = req.params;
  
  const query = 'DELETE FROM inscricoes WHERE id = ?';
  
  db.query(query, [id], (error, results) => {
    if (error) {
      console.error('Erro ao excluir:', error);
      return res.json({ success: false, error: 'Erro ao excluir' });
    }
    
    res.json({
      success: true,
      message: 'Inscrição excluída com sucesso!'
    });
  });
});

app.get('/api/admin/stats', (req, res) => {
  const query = `
    select
      count(*) as total,
      count(distinct cidade) as cidades,
      tipo_cadastro,
      count(*) as quantidade
    from inscricoes 
    group by tipo_cadastro
  `;
  
  db.query(query, (error, results) => {
    if (error) {
      return res.json({ error: 'Erro ao buscar estatísticas' });
    }
    res.json({ success: true, stats: results });
  });
});

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`API rodando: http://localhost:${PORT}`);
  console.log(' Pronta para receber cadastros!');
  console.log('='.repeat(50));
});

