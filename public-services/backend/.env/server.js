import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database.js';
import userRoutes from './routes/users.js';

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=Gestão_Pública
DB_PORT=3000


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
  
app.use(cors());
app.use(express.json());

app.use('/api', userRoutes);

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Servidor rodando normalmente',
    timestamp: new Date().toISOString()
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Erro interno do servidor'
  });
});

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada'
  });
});


app.delete('/api/inscricoes/:id', (req, res) => {
  const { id } = req.params;
  
  console.log('🔴 TENTANDO EXCLUIR ID:', id);
  
  const query = 'DELETE FROM inscricoes WHERE id = ?';
  
  db.query(query, [id], (error, results) => {
    if (error) {
      console.log('❌ Erro MySQL:', error);
      return res.status(500).json({ 
        success: false, 
        error: `Erro ao excluir: ${error.message}` 
      });
    }
    
    console.log('✅ Resultado da exclusão:', results);
    
    if (results.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        error: 'Cadastro não encontrado' 
      });
    }
    
    res.json({
      success: true,
      message: 'Cadastro excluído com sucesso'
    });
  });
});

app.listen(PORT, () => {
  console.log(` Servidor rodando na porta ${PORT}`);
  console.log(` Ambiente: ${process.env.NODE_ENV}`);
  console.log(` Health check: http://localhost:${PORT}/api/health`);
});
