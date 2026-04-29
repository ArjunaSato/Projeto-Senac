// importar o módulo de conexao com o banco de dados
const con = require("../database/conexao.js")

 function cadastrar(titulo_categoria){
    con.query(`insert into categoria set ?`,titulo_categoria,(erro,resultado)=>{
        if(erro){
            return `Erro ao tentar cadastrar`
        }
        else{
            return resultado

        }
    })
}

 function listar(){
    return new Promise((resolve,reject)=>{
        con.query(`select * from categoria ORDER BY titulo_categoria`, (erro,resultado)=>{
        if(erro){
            reject(`Erro ao listar as catagorias`)
        }
        else{
            resolve (resultado)
        }
    }) 
    })
}



 function pesquisarCategoria(titulo_categoria){
    con.query(`select * from categoria where titulo_categoria = ?`,titulo_categoria, (erro,resultado)=>{
        if(erro){
            return `Erro ao listar as categorias`
        }
        else{
            return resultado
        }
    })
}

module.exports = {
    cadastrar,
    listar,
    pesquisarCategoria
}