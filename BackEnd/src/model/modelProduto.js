import conexao from '../../config/db.js'

const modelProduto = {
    cadastrar: async (nome, quantidade, valor, codigo) => {
        try {
            const result = await conexao.query(
                "INSERT INTO produto (nome, quantidade, valor, codigo) VALUES (?,?,?,?)",
                [nome, quantidade, valor, codigo]);
            return result;
        }
        catch (erro) {
            throw erro;
        }
    },

    listar: async () => {
        try {
            const resultado = await conexao.query(
                "SELECT nome, quantidade, valor, codigo from produto"
            );
            return resultado;
        }
        catch {
            throw erro;
        }
    },

    atulizarProduto: async (nome, quantidade, valor, id) => {
        try {
            const resultado = await conexao.query('UPDATE produto SET nome = ?, quantidade = ?, valor = ? WHERE id =?', [nome, quantidade, valor, id]);
            return resultado;
        }
        catch (erro) {
            throw erro;
        }

    },

    deletarProduto: async (id) => {
        try {
            const resultado = await conexao.query("DELETE from produto WHERE id = ?", [id]);
            return resultado;
        }
        catch (erro) {
            throw erro;
        }

    },


    listarporID: async (id) => {
        try {
            const objeto = await ModelColaborador.listarporID(id);
            console.log(objeto)
            if (objeto.length > 0) {
                return res.status(200).json(objeto)
            }
            else {
                return res.status(404).json({ msg: "Objeto com o ID " + req.params.id + "não existe" });
            }
        }
        catch (erro) {
            console.log(erro)
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    pesquisarProdutos: async (nome) => {
        try {
            nome = nome.toLowerCase().trim();

            const [resultado] = await conexao.query(
                `SELECT id, nome, quantidade, valor, codigo 
                from produto
                 WHERE nome LIKE ?
                 ORDER BY nome ASC`,
                [`%${nome}%`]
            );

            return resultado;

        } catch (erro) {
            throw erro;
        }
    }
}

export default modelProduto;