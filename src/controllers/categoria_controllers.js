const cad = require("../models/Categoria.js")

function cadastrarCategoria(categoria){
    // Estamos cadastrando a categoria com suas letras maiúsculas
    // O comando toUpperCase converte as letras para maiúsculas
    return cad.cadastrar(categoria)
}
async function listarCategoria(){
    return await cad.listar()
}


module.exports = {
    cadastrarCategoria,
    listarCategoria
}
