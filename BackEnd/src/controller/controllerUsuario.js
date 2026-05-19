import modelUsuario from '../model/modelUsuario.js';

const controllerUsuario = {
     cadastrar: async (req, res) => {
        //desestruturar o objeto json 
        const { NOME, IDADE, CIDADE, ESTADO, BAIRRO, PAIS, EMAIL, SENHA, REGRA } = req.body;

        console.log(req.body);

        try {
            const [cadastro] = await modelUsuario.cadastrar(NOME, IDADE, CIDADE, ESTADO, BAIRRO, PAIS, EMAIL, SENHA, REGRA);

            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao cadastrar" });
            }

        }
        catch (erro) {
            if (erro.errno === 1062) {
                return res.status(409).json({ msg: "Valores duplicados" })
            }
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    login: async (req,res)=>{
        const {EMAIL,SENHA} = req.body;

        console.log(req.body);
        try{
            const validar = await modelUsuario.validarLogin(EMAIL,SENHA);

            console.log(validar);

            if(!validar){
                return res.status(401).json({msg:"Falha ao realizar o login"});
            }
            else{
                return res.status(200).json(validar);
            }
        }
        catch(erro){
            console.log(erro);
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    }
}

export default controllerUsuario;