import express from 'express';
import controllerRaiz from '../controller/controllerRoot.js';
import controllerUsuario from '../controller/controllerUsuario.js';
import controllerProduto from '../controller/controllerProduto.js';
import controllerColaborador from '../controller/controllerColaborador.js';
const router = express.Router();

//rota raiz
router.get('/', controllerRaiz.raiz);

//rotas do usuário
router.post('/usuario', controllerUsuario.cadastrar);//ok
router.post('/login', controllerUsuario.login);//ok

//rotas do Produto
router.post('/produto', controllerProduto.cadastrar);//ok
router.get('/produto', controllerProduto.listar);//ok
router.put('/produto/:id', controllerProduto.atulizarProduto);//ok
router.delete('/produto/:id', controllerProduto.deletarProduto);//ok
router.get('/produto/pesquisar', controllerProduto.pesquisarProdutos);//ok



//rota para listar por id
router.get('/produto/:id', controllerProduto.listarporID);

//coloborador
router.post('/colaborador', controllerColaborador.cadastrar);



export default router;





