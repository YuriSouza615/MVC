import conexao from "../../config/db.js"

const ModelColaborador = {
    cadastrar: async (id_usuario, nome, idade, cidade, estado, bairro, nf) => {

        try {
            const result = await conexao.query(
                "INSERT INTO colaborador (id_usuario, nome, idade, cidade, estado, bairro, nf) VALUES (?,?,?,?,?,?,?)",
                [id_usuario, nome, idade, cidade, estado, bairro, nf]);
            return result;
        }
        catch (erro) {
            throw erro;
        }
    }
}

export default ModelColaborador;