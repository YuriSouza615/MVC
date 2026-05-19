import ModelColaborador from "../model/modelColaborador.js";

const controllerColaborador = {
    raiz: async (req, res) => {
        res.status(200).json({ msg: "API ESTÁ OLINE" })
    },

    cadastrar: async (req, res) => {
        //desestruturar o objeto json 
        const { id_usuario, nome, idade, cidade, estado, bairro, nf } = req.body;


        try {
            const [cadastro] = await ModelColaborador.cadastrar(id_usuario, nome, idade, cidade, estado, bairro, nf);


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
    }
}
export default controllerColaborador;