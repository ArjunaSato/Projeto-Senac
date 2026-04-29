const cli = require("../models/Cliente")
const con = require("../database/conexao.js");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt'); // Não esqueça de importar o bcrypt no topo do arquivo





async function cadastrarCliente(req, res) {

    const {
        nome, email, sexo, endereco, cpf, rg,
        data_nascimento, telefone, id_Plano, id_objetivo, senha
    } = req.body;

    // 1. Criptografa a senha antes de enviar para o banco
    // O número 12 é o "salt", que define o nível de segurança
    const senhaCriptografada = await bcrypt.hash(senha, 12);

    // 2. Monta o objeto com a senha já criptografada
    const dadosParaBanco = {
        nome, email, sexo, endereco, cpf, rg,
        data_nascimento, telefone, id_Plano, id_objetivo,
        senha: senhaCriptografada // Substituímos a senha plana pela segura
    };

    // 3. Chama o model para inserir no banco
    const resultado = await cli.cadastrar(dadosParaBanco);

    // 4. Retorna o sucesso
    res.status(201).json({
        sucesso: true,
        msg: "Cliente cadastrado com sucesso!",
        id: resultado.insertId
    });


}


async function cadastrarContato(req, res) {
    const {
        nome_completo, email, telefone, id_plano, mensagem
    } = req.body;

    const dadosParaBanco = {
        nome_completo, email, telefone, id_plano, mensagem
    };

    // Sem o try/catch, se o banco falhar aqui, a rota não responde e o servidor pode cair
    const resultado = await cli.enviar(dadosParaBanco);

    res.status(201).json({
        sucesso: true,
        msg: "Mensagem enviada com sucesso!",
        id: resultado.insertId
    });
}

// cliente_controllers.js
async function listarAvaliacao(req, res) {
    const resultado = await cli.listarAvaliacao(); // Chama o Model
    res.send({ msg: resultado }); // Envia no formato que a rota espera
}

async function listarHorarios(req, res) {
    try {
        // Use 'cli' que é a constante definida na linha 1 do seu arquivo
        const dados = await cli.listarHorario();

        res.json({
            sucesso: true,
            msg: dados
        });
    } catch (err) {
        console.error("DETALHE DO ERRO NO BACKEND:", err);
        res.status(500).json({
            sucesso: false,
            msg: "Erro interno ao buscar grade de horários"
        });
    }
}


async function listarPlanos(req, res) {
    try {
        const resultado = await cli.listarPlanos(); // Chama o Model

        // O segredo está aqui: envie 'sucesso' e 'dados'
        res.json({
            sucesso: true,
            dados: resultado
        });
    } catch (erro) {
        console.error("Erro no controller listarPlanos:", erro);
        res.status(500).json({
            sucesso: false,
            msg: "Erro ao carregar planos"
        });
    }
}





async function listarObjetivos(req, res) {
    const resultado = await cli.listarObjetivos(); // Chama o Model
    res.send({ msg: resultado }); // Envia no formato que a rota espera
}





// cliente_controllers.js
async function logar(req, res) {
    const { email, senha } = req.body; // Pega os dados que o Login.js enviou

    const sql = "SELECT * FROM aluno WHERE email = ?";
    
    con.query(sql, [email], async (erro, resultados) => {
        if (erro) return res.status(500).json({ sucesso: false, msg: "Erro no banco" });

        if (resultados.length > 0) {
            const usuario = resultados[0];

            // IMPORTANTE: O bcrypt compara a senha digitada (senha) 
            // com a senha criptografada do banco (usuario.senha)
            const senhaValida = await bcrypt.compare(senha, usuario.senha);

            if (senhaValida) {
                // Se a senha bater, gera o token usando a chave do .env
                const token = jwt.sign(
                    { id: usuario.id_aluno }, 
                    process.env.JWT_KEY, 
                    { expiresIn: '30d' }
                );

                return res.json({
                    sucesso: true,
                    token: token,
                    id: usuario.id_aluno,
                    nome: usuario.nome,
                    email: usuario.email
                });
            }
        }

        // Se chegar aqui, ou o e-mail não existe ou a senha está errada
        // Por segurança, mandamos a mesma mensagem 401
        return res.status(401).json({ sucesso: false, msg: "Usuário não autenticado. Fazer login" });
    });
}

async function modalidade_alunos(req, res) {
    const id_aluno = req.params.id_aluno;

    try {
        // Chamando a função do Model
        const grade = await cli.modalidade_aluno(id_aluno);

        if (grade && grade.length > 0) {
            res.json({ sucesso: true, dados: grade });
        } else {
            res.json({ sucesso: true, dados: [], msg: "Nenhuma aula encontrada para este aluno." });
        }
    } catch (err) {
        console.error("Erro no Controller:", err);
        res.status(500).json({ sucesso: false, erro: "Erro ao buscar grade de horários." });
    }
}



async function exibirPerfil(req, res) {
    try {
        const id_aluno = req.usuarioId;

        const sql = `
    SELECT 
        a.nome, 
        p.plano AS nome_plano, 
        av.valor_massa_muscular, 
        av.data_avaliacao, 
        av.altura, 
        av.peso, 
        av.braco_esquerdo, 
        av.braco_direito,
        av.abdomen,
        av.triciptal,
        av.peitoral,
        av.cintura,
        av.quadril,
        av.braco_esquerdo,
        av.braco_direito,
        av.panturrilha,
        m.nome_completo AS nome_modalidade, 
        per.nome_completo AS nome_personal
    FROM aluno a
    LEFT JOIN plano p ON a.id_plano = p.id_plano
    LEFT JOIN avaliacao av ON a.id_aluno = av.id_aluno
    LEFT JOIN personal per ON av.id_personal = per.id_personal
    LEFT JOIN modalidade m ON av.id_modalidade = m.id_modalidade
    WHERE a.id_aluno = ?
    ORDER BY av.id_avaliacao DESC LIMIT 1
`;

        // Agora que 'con' foi importado lá no topo, ele vai funcionar aqui
        con.query(sql, [id_aluno], (erro, resultados) => {
            if (erro) {
                console.error("ERRO NO SQL:", erro.sqlMessage);
                return res.status(500).json({ sucesso: false, msg: erro.sqlMessage });
            }

            if (resultados.length > 0) {
                res.json({ sucesso: true, dados: resultados[0] });
            } else {
                res.json({ sucesso: false, msg: "Nenhum dado encontrado" });
            }
        });

    } catch (err) {
        console.error("ERRO CRÍTICO NO CONTROLLER:", err);
        res.status(500).json({ sucesso: false, msg: "Erro interno no servidor" });
    }
}



// Não esqueça de adicionar 'logar' ao module.exports no final do arquivo!




async function listarbuscarPorId(id) {
    return await cli.buscarPorId(id)
}

module.exports = {
    cadastrarCliente,
    cadastrarContato,
    listarPlanos,
    listarObjetivos,
    listarbuscarPorId,
    logar,
    listarAvaliacao,
    exibirPerfil,
    listarHorarios,
    modalidade_alunos

}