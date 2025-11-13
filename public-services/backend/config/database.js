import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '1234',
  database: process.env.DB_NAME || 'Gestão_Pública',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
};

console.log('Configurando banco de dados...');
console.log('Banco:', dbConfig.database);
console.log('Host:', dbConfig.host);

const pool = mysql.createPool(dbConfig);

export const connectDB = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('CONECTADO AO BANCO DE DADOS MYSQL!');
    
    
    const [result] = await connection.execute('SELECT 1 + 1 as test');
    console.log('Teste de conexão:', result[0].test);
    
    connection.release();
    return pool;
  } catch (error) {
    console.error('ERRO AO CONECTAR COM O BANCO:');
    console.error('Mensagem:', error.message);
    console.error('Código:', error.code);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('Verifique usuário e senha no arquivo .env');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('Banco não existe. Execute: npm run init');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('MySQL não está rodando');
    }
    
    process.exit(1);
  }
};

export { pool };

export const healthCheck = async () => {
  try {
    const [result] = await pool.execute('SELECT NOW() as timestamp, 1 as status');
    return {
      status: 'healthy',
      timestamp: result[0].timestamp,
      database: process.env.DB_NAME
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error.message,
      database: process.env.DB_NAME
    };
  }
};