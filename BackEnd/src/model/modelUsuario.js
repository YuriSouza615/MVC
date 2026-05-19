import conexao from '../../config/db.js'
import jwt from 'jsonwebtoken';
//import da biblioteca bcrypt para senha
import bcrypt from 'bcrypt';
import 'dotenv/config.js';

const modelUsuario = {
    cadastrar: async (NOME, IDADE, CIDADE, ESTADO, BAIRRO, PAIS, EMAIL, SENHA, REGRA)=> {

        const senhaHash = await bcrypt.hash(SENHA,10);

        try {
            const result = await conexao.query(
                "INSERT INTO usuarios (NOME, IDADE, CIDADE, ESTADO, BAIRRO, PAIS, EMAIL, SENHA, REGRA) VALUES (?,?,?,?,?,?,?,?,?)",
                [NOME, IDADE, CIDADE, ESTADO, BAIRRO, PAIS, EMAIL, senhaHash, REGRA]);
            return result;
        }
        catch (erro) {
            throw erro;
        }
    },

    validarLogin: async (EMAIL,SENHA)=>{
        try{
            const [consulta] = await modelUsuario.buscarEmail(EMAIL);

            console.log(consulta);

            const combinacao = await bcrypt.compare(SENHA, consulta[0].SENHA);

          
            if (combinacao) {
                const accessToken = jwt.sign(
                    {id_usuario: consulta[0].ID, nome: consulta[0].NOME, EMAIL: consulta[0].EMAIL},
                    process.env.JWT_SECRET,
                    {expiresIn: '25m'}
                );

                return{idUsuario: consulta[0].ID, regra: consulta[0].REGRA, accessToken};
            }
            else {
                return null;
            }
        }
        catch (erro) {
            throw erro;
        }
    }, 

    buscarEmail: async(EMAIL)=>{
        try{
            const resultado = await conexao.query("SELECT ID, NOME, IDADE, CIDADE, ESTADO, BAIRRO, PAIS, EMAIL, SENHA, REGRA FROM usuarios WHERE EMAIL = ?", [EMAIL]);
            return resultado;
        }
        catch(erro){
            throw erro;
        }
    },
}

export default modelUsuario;