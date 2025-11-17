
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",      
  database: "auraverde"   
});

db.connect(err => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err);
  } else {
    console.log("Conectado ao banco MySQL!");
  }
});

app.post("/api/inscricao", (req, res) => {
  const { nome, email, telefone, cidade, estado, tipoCadasro, mensagem } = req.body;
  const sql = "INSERT INTO inscricoes (nome, email, telefone, cidade, estado, tipo, mensagem) VALUES (?, ?, ?, ?, ?, ?, ?)";

  db.query(sql, [nome, email, telefone, cidade, estado, tipo, mensagem], (err, result) => {
    if (err) {
      console.error("Erro ao inserir:", err);
      return res.status(500).send("Erro ao salvar dados.");
    }
    res.send("Inscrição cadastrada com sucesso!");
  });
});

app.listen(3001, () => console.log("Servidor rodando na porta 3001"));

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


