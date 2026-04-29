const cad = require("../models/Produto")

function cadastrarProduto(nome_produto, fabricante_produto, id_categoria, descricao,preco,desconto,fotocapa,foto1,foto2,foto3){
    // Estamos cadastrando o produto com suas letras maiúsculas
    // O comando toUpperCase converte as letras para maiúsculas
    return cad.cadastrar(nome_produto, fabricante_produto, id_categoria, descricao,preco,desconto,fotocapa,foto1,foto2,foto3)
}

const converterFotos = (produto) => {
    const novoItem = { ...produto };
    const camposFoto = ['fotocapa', 'foto1', 'foto2', 'foto3'];
    
    camposFoto.forEach(campo => {
        if (novoItem[campo] && Buffer.isBuffer(novoItem[campo])) {
            novoItem[campo] = novoItem[campo].toString('base64');
        }
    });
    return novoItem;
};


async function listarProduto() {
    return await cad.listar()
}

async function listarLivrosDigitais() {
    return await cad.livrosDigitais()
}

async function listarLivrosImportados() {
    return await cad.livrosImportados()
}

// LANÇAMENTOS
async function listarLancamentos() {
    let rs = await cad.lancamentos(); // Supondo que o model tenha essa função
    if (!Array.isArray(rs)) return rs;

    return rs.map(item => converterFotos(item));
}



async function listarTecnologia() {
    return await cad.Tecnologia()
}

// BUSCAR POR ID
async function listarbuscarPorId(id) {
    let rs = await cad.buscarPorId(id);
    if (!rs || rs.length === 0) return null;

    // Como buscarPorId retorna um array, mapeamos para formatar
    return rs.map(item => converterFotos(item));
}

module.exports = {
    cadastrarProduto,
    listarProduto,
    listarLivrosDigitais,
    listarLivrosImportados,
    listarLancamentos,
    listarTecnologia,
    listarbuscarPorId
}