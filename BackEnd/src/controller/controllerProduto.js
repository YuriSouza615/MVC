import modelProduto from '../model/modelProduto.js';

const controllerProduto = {
    cadastrar: async (req, res) => {
        //desestruturar o objeto json 
        const { nome, quantidade, valor, codigo } = req.body;

        try {
            const [cadastro] = await modelProduto.cadastrar(nome, quantidade, valor, codigo);

            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao cadastrar" });
            }

        }
        catch (erro) {
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    listar: async (req, res) => {
        try {
            const [consulta] = await modelProduto.listar();

            return res.status(200).json(consulta);
        }
        catch {
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    atulizarProduto: async (req, res) => {

        const { nome, quantidade, valor } = req.body; //objeto no  corpo da prequisição
        const { id } = req.params; //recuperar p id do  parâmetro da roda

        console.log(req.body); //verifica se objeto está chegando
        console.log(req.params.id); //verifica se o id está chegando

        try {
            if (!nome || !quantidade || !valor) {
                return res.status(400).json({ msg: "Todos os campos são obrigatórios" });
            }
            const [atualizar] = await modelProduto.atulizarProduto(nome, quantidade, valor, id);
            console.log(atualizar.affectedRows);

            if (atualizar.affectedRows > 0) {
                return res.status(200).json({ msg: "Atualizar com sucesso" });
            }
            else {
                return res.status(404).json({ msg: "Falha ao Atualizar" });
            }

        }
        catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    deletarProduto: async (req, res) => {
        const { id } = req.params;

        try {
            const [deletar] = await modelProduto.deletarProduto(id);

            if (deletar.affectedRows > 0) {
                return res.status(204).send();
            }
            else {
                return res.status(404).json({ msg: "Falha ao deletar" });
            }
        }
        catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor " });
        }
    },

    listarporID: async (req, res) => {
        try {
            const consulta = await medelProduto.listarporID(req.params.id);

            return res.status(200).json(consulta);
        }
        catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    pesquisarProdutos: async (req, res) => {
        try {
            const { nome } = req.query;

            if (!nome) {
                return res.status(400).json({
                    mensagem: 'Informe um nome'
                })
            }

            const produtos = await modelProduto.pesquisarProdutos(nome);

            res.status(200).json(produtos);

        } catch (erro) {
            console.log(erro);
            res.status(500).json({ mensagem: 'Erro ao pesquisar produtos' });
        }
    }


}

export default controllerProduto;