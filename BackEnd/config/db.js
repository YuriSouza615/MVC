//incluir biblioteca de conexão
import mysql from "mysql2/promise.js"
import 'dotenv/config.js';
console.log(process.env.HOST);
//criar conexão com banco de dados
const conexao = mysql.createPool({
    host: process.env.HOST,
    port: process.env.PORT,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
});

export default conexao;