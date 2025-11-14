const mysql = require('mysql2');

const senhasTeste = [
  '',           // vazia
  '1234',       // sua tentativa anterior
  'root',       // comum
  'password',   // comum
  '123456',     // comum
  'mysql',      // comum
  'admin',      // comum
  '12345'       // comum
];

console.log('🔍 Testando senhas do MySQL...\n');

let senhaEncontrada = null;

const testarSenha = (senha, index) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const connection = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: senha,
        port: 3306,
        connectTimeout: 2000
      });

      connection.connect((error) => {
        if (!error) {
          console.log(`🎉 ✅ SENHA ENCONTRADA: "${senha || '(vazia)'}"`);
          senhaEncontrada = senha;
          connection.end();
          resolve(true);
        } else {
          console.log(`❌ "${senha || '(vazia)'}" - Falhou`);
          connection.end();
          resolve(false);
        }
      });
    }, index * 500); // Delay entre testes
  });
};

const testarTodas = async () => {
  for (let i = 0; i < senhasTeste.length; i++) {
    if (senhaEncontrada) break;
    await testarSenha(senhasTeste[i], i);
  }
  
  if (!senhaEncontrada) {
    console.log('\n💡 Nenhuma senha comum funcionou.');
    console.log('📋 Tente estas opções:');
    console.log('1. mysql -u root -p (e digite a senha que você usa no Workbench)');
    console.log('2. Verifique se criou senha durante a instalação');
    console.log('3. Reset da senha pode ser necessário');
  } else {
    console.log(`\n🚀 Use esta senha no server.js: password: '${senhaEncontrada}'`);
  }
};

testarTodas();