const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Conexão com MySQL - COM MAIS OPÇÕES
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'meubanco',
  port: 3306,
  multipleStatements: true // permite múltiplas queries
});

// Conectar ao MySQL com tratamento melhor
db.connect((error) => {
  if (error) {
    console.log('❌ Erro MySQL:', error.message);
    console.log('💡 Dica: Verifique se:');
    console.log('   - MySQL está rodando');
    console.log('   - Banco "meubanco" existe');
    console.log('   - Usuário/senha estão corretos');
  } else {
    console.log('✅ Conectado ao MySQL!');
    
    // Criar tabela automaticamente se não existir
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
        console.log('❌ Erro ao criar tabela:', err.message);
      } else {
        console.log('✅ Tabela "inscricoes" verificada/criada!');
      }
    });
  }
});

// Rota de teste melhorada
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API funcionando!',
    endpoints: {
      test: '/test-db',
      create: 'POST /api/inscricoes',
      list: 'GET /api/inscricoes'
    }
  });
});

// Teste de banco completo
app.get('/test-db', (req, res) => {
  // Primeiro verifica a conexão
  db.query('SELECT 1 + 1 AS result', (error, results) => {
    if (error) {
      return res.json({ 
        success: false, 
        error: `Erro de conexão: ${error.message}` 
      });
    }
    
    // Depois verifica a tabela
    db.query('SELECT COUNT(*) as total FROM inscricoes', (countError, countResults) => {
      if (countError) {
        return res.json({
          success: false,
          error: `Tabela não encontrada: ${countError.message}`
        });
      }
      
      res.json({
        success: true,
        message: '✅ Banco e tabela OK!',
        conexao: results[0].result,
        total_inscricoes: countResults[0].total
      });
    });
  });
});

// 📝 ROTA PARA SALVAR INSCRIÇÃO COM DEBUG
app.post('/api/inscricoes', (req, res) => {
  console.log('📥 Dados recebidos:', req.body);
  
  const { 
    nome, 
    email, 
    telefone, 
    cidade, 
    estado, 
    tipo_cadastro, 
    mensagem 
  } = req.body;
  
  // Validação
  if (!nome || !email || !telefone || !cidade || !estado || !tipo_cadastro) {
    console.log('❌ Validação falhou - campos obrigatórios faltando');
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
  console.log('📋 Query:', query);
  console.log('🎯 Valores:', values);
  
  db.query(query, values, (error, results) => {
    if (error) {
      console.log('❌ Erro MySQL:', error);
      return res.status(500).json({ 
        success: false, 
        error: `Erro no banco: ${error.message}` 
      });
    }
    
    console.log('✅ Inserido com ID:', results.insertId);
    
    res.json({
      success: true,
      message: '✅ Cadastro realizado com sucesso!',
      id: results.insertId
    });
  });
});

// 📋 LISTAR INSCRIÇÕES
app.get('/api/inscricoes', (req, res) => {
  console.log('📤 Buscando inscrições...');
  
  const query = 'SELECT * FROM inscricoes ORDER BY data_inscricao DESC';
  
  db.query(query, (error, results) => {
    if (error) {
      console.log('❌ Erro ao buscar:', error);
      return res.status(500).json({ 
        success: false, 
        error: `Erro ao buscar: ${error.message}` 
      });
    }
    
    console.log(`✅ Encontradas ${results.length} inscrições`);
    
    res.json({
      success: true,
      total: results.length,
      inscricoes: results
    });
  });
});

app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log(`🚀 API rodando: http://localhost:${PORT}`);
  console.log('='.repeat(60));
});