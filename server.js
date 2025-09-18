// importa o 'express', que é um framework pra criar servidor web em Node.js
const express = require('express');

// importa a biblioteca 'mysql2/promise', que é versão moderna e baseada em Promises do driver do MySQL
const mysql = require('mysql2/promise');

// importa o módulo 'path' do Node.js, que ajuda a trabalhar com caminhos de arquivos.
const path = require('path');

// cria instância do aplicativo express
const app = express();

// define a porta em que o servidor irá rodar
const port = 3000;

// Middleware (ponte) para o Express entender as requisições JSON
app.use(express.json());

// Middleware (ponte) para o Express entender os dados de Formularios HTML
app.use(express.urlencoded({ extended: true}));

// Middleware (ponte) para servir arquivos estáticos (como HTML, CSS, JS) da pasta 'public' que jaja vamos criar
app.use(express.static(path.join(__dirname, 'public')));

// Objeto de configuração para a conexão com o banco de dados MYSQL
const dbConfig = {
    host: 'localhost', // endereço do servidor do BD
    user: 'root', // o nome do usuario do MYSQL
    password: '', // a senha do usuario do MYSQL
    database: 'crud_db2' // o nome do banco de dados
};

// Declara uma variável 'pool' que será usada para gerenciar as conexões com o banco.
let pool;

// Função assíncrona para conectar ao banco de dados
async function connectToDataBase(){
    try{
        // cria um 'pool' de conexões, que é mais eficiente do que criar uma nova conexão para cada query
        pool = mysql.createPool(dbConfig);
        // mensagem de que deu certo
        console.log('Conexão com o banco de dados MYSQL estabelecida com sucesso!');
    }
}