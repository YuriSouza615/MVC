import express from 'express';
import conexao from '../config/db.js';
import routers from './rotas/routers.js';
import verificarToken from '../src/middlewares/token.js';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors()); // biblioteca para permitir a comunicação http de servidres externos(web)

//Verificação de token nas rotas de API
app.use('/api', verificarToken);

app.use(routers);

conexao.query("select 1")
    .then(() => {
        console.log("sucesso")
        app.listen(3001, () => {
            console.log("servidor rodando na url:http://localhost:3001")
        });
    })
    .catch(erro => console.log("Falha na conexão\n" + erro))