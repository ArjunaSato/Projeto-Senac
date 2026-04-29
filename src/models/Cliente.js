// importar o módulo de conexao com o banco de dados
const con = require("../database/conexao.js")


function cadastrar(dados) {
    return new Promise((resolve, reject) => {
        // No MySQL, o 'SET ?' pega as chaves do objeto e transforma em colunas
        const sql = "INSERT INTO aluno SET ?";

        con.query(sql, dados, (erro, resultado) => {
            if (erro) {
                // Se der erro, o reject avisa o catch do Controller
                reject(erro);
            } else {
                // Se der certo, o resolve envia o resultado (incluindo o ID gerado)
                resolve(resultado);
            }
        });
    });
}

function enviar(dados) {
    return new Promise((resolve, reject) => {
        // No MySQL, o 'SET ?' pega as chaves do objeto e transforma em colunas
        const sql = "INSERT INTO contato SET ?";

        con.query(sql, dados, (erro, resultado) => {
            if (erro) {
                // Se der erro, o reject avisa o catch do Controller
                reject(erro);
            } else {
                // Se der certo, o resolve envia o resultado (incluindo o ID gerado)
                resolve(resultado);
            }
        });
    });
}




function listarObjetivos() {
    return new Promise((resolve, reject) => {
        // Selecionando o ID e a descrição da tabela modalidade
        const sql = "SELECT id_modalidade, descricao FROM modalidade";

        con.query(sql, (erro, resultado) => {
            if (erro) {
                reject(`Erro ao buscar objetivos: ${erro.message}`);
            } else {
                resolve(resultado);
            }
        });
    });
}


function listarAvaliacao() {
    return new Promise((resolve, reject) => {
        // Correção da Query: removido o '*' e o 'from' extra
        const sql = "SELECT id_avaliacao, valor_massa_muscular, data_avaliacao, altura, peso,triciptal,peitoral,cintura,quadril,braco_esquerdo,braco_direito,panturrilha,abdomen,id_personal,id_aluno,id_modalidade FROM avaliacao";

        con.query(sql, (erro, resultado) => {
            if (erro) {
                // É melhor rejeitar o erro real para ajudar no debug
                reject(`Erro ao listar os planos: ${erro.message}`);
            } else {
                resolve(resultado);
            }
        });
    });
}

function listarHorario() {
    return new Promise((resolve, reject) => {
        // Use exatamente os nomes das colunas que você me mandou da tabela 'horario'
        // E garanta que a tabela 'modalidade' tenha a coluna 'nome_completo'
        const sql = `
            SELECT 
                h.semana, 
                h.horario_inicio, 
                h.horario_fim, 
                m.nome_completo AS nome_modalidade
            FROM horario h
            INNER JOIN modalidade m ON h.id_modalidade = m.id_modalidade
            ORDER BY FIELD(h.semana, 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado')
        `;

        con.query(sql, (erro, resultados) => {
            if (erro) {
                return reject(erro);
            }
            resolve(resultados);
        });
    });
}

function listarPlanos() {
    return new Promise((resolve, reject) => {
        const sql = "SELECT id_plano, plano, descricao, quantidade_meses, preco, desconto FROM plano";

        con.query(sql, (erro, resultado) => {
            if (erro) {
                reject(erro); // Rejeita o objeto de erro completo
            } else {
                resolve(resultado);
            }
        });
    });
}



// No seu model (ex: alunoModel.js)
function autenticar(filtro) {
    return new Promise((resolve, reject) => {
        // Busca tanto por e-mail quanto por nome para simplificar a query
        const sql = "SELECT * FROM aluno WHERE email = ? OR nome = ?";
        con.query(sql, [filtro, filtro], (erro, resultado) => {
            if (erro) return reject(erro);
            // Retorna o primeiro usuário encontrado ou null
            resolve(resultado.length > 0 ? resultado[0] : null);
        });
    });
}


function modalidade_aluno(id_aluno){
    return new Promise((resolve, reject) => {
        const sql = `
    SELECT 
        m.nome_completo AS modalidade,         -- Ajustado de nome_completo para nome (comum em tabelas de modalidade)
        p.nome_completo AS personal,
        h.horario_inicio AS hora,
        h.horario_fim AS hora_fim, 
        h.semana AS dia              -- AQUI ESTAVA O ERRO: O nome da coluna é 'semana'
    FROM modalidade_aluno ma
    JOIN modalidade m ON ma.id_modalidade = m.id_modalidade
    JOIN personal p ON ma.id_personal = p.id_personal
    JOIN horario h ON ma.id_horario = h.id_horario
    WHERE ma.id_aluno = ?`;

        con.query(sql, [id_aluno], (erro, resultado) => {
            if (erro) return reject(erro);
            resolve(resultado);
        });
    });
}
function buscarDadosPerfil(id) {
    return new Promise((resolve, reject) => {
        const sql = `
    SELECT 
        a.nome, 
        p.plano AS nome_plano, 
        av.*,
        per.nome_completo AS nome_personal, 
        mdl.nome AS nome_modalidade
    FROM aluno a
    LEFT JOIN plano p ON a.id_plano = p.id_plano
    LEFT JOIN avaliacao av ON a.id_aluno = av.id_aluno
    LEFT JOIN personal per ON av.id_personal = per.id_personal
    LEFT JOIN modalidade mdl ON av.id_modalidade = mdl.id_modalidade
    WHERE a.id_aluno = ?
    ORDER BY av.id_avaliacao DESC LIMIT 1
`;
        con.query(sql, [id], (erro, resultado) => {
            if (erro) return reject(erro);
            resolve(resultado.length > 0 ? resultado[0] : null);
        });
    });
}



module.exports = {
    cadastrar,
    enviar,
    listarObjetivos,
    listarPlanos,
    autenticar,
    listarAvaliacao,
    buscarDadosPerfil,
    listarHorario,
    modalidade_aluno
}
