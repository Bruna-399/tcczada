import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

async function initializeDatabase() {
  let connection;
  
  try {
   
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT || 3306
    });

    console.log('Conectado ao MySQL server');

    await connection.execute('create table if not exists smart_city_db');
    console.log('Banco de dados criado/verificado');

    await connection.end();

    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: 'smart_city_db',
      port: process.env.DB_PORT || 3306,
      multipleStatements: true
    });

    const sqlScript = `

      create table if not exists users (
        id int primary key auto_increment,
        nome varchar(100) not null ,
        email varchar(100) unique not null,
        telefone varchar(20) not null ,
        cidade varchar(50) not null ,
        estado varchar(2) not null,
        tipo_cadastro enum('cidadão', 'empresa', 'org público', 'ong') default 'cidadão',
        mensagem text,
        ativo boolean default true,
        created_at timestamp default current_timestamp,
        updated_at timestamp default current_timestamp on update current_timestamp
      );

      insert ignore into users (nome, email, telefone, cidade, estado, tipo_cadastro, mensagem) values
      ('João Silva', 'joao.silva@email.com', '(11) 99999-9999', 'São Paulo', 'SP', 'cidadão', 'Interessado em projetos de reciclagem'),
      ('Maria Santos', 'maria.santos@email.com', '(21) 88888-8888', 'Rio de Janeiro', 'RJ', 'empresa', 'Empresa de energia solar'),
      ('Prefeitura Municipal', 'contato@prefeitura.gov.br', '(31) 77777-7777', 'Belo Horizonte', 'MG', 'org público', 'Órgão público interessado em parcerias'),
      ('ONG Verde Vida', 'contato@verdevida.org', '(41) 66666-6666', 'Curitiba', 'PR', 'ong', 'Organização não governamental ambiental');
    `;

    await connection.execute(sqlScript);
    console.log('Tabelas criadas com sucesso!');
    console.log('Dados de exemplo inseridos!');

    const [tables] = await connection.execute('SHOW TABLES');
    console.log(' Tabelas no banco:');
    tables.forEach(table => {
      console.log(`   - ${table.Tables_in_smart_city_db}`);
    });

    const [[{ userCount }]] = await connection.execute('SELECT COUNT(*) as userCount FROM users');
    console.log(`Total de usuários cadastrados: ${userCount}`);

  } catch (error) {
    console.error(' Erro ao inicializar banco de dados:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initializeDatabase();