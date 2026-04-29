// importar o módulo de conexao com o banco de dados
const con = require("../database/conexao.js")

 function cadastrar(nome_produto, fabricante_produto, id_categoria, descricao,preco,desconto,fotocapa,foto1,foto2,foto3){
    con.query(`insert into produto set ?`,[nome_produto, fabricante_produto, id_categoria, descricao,preco,desconto,fotocapa,foto1,foto2,foto3],(erro,resultado)=>{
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
        con.query(`select * from produto`, (erro,resultado)=>{
            if(erro){
                reject (`Erro ao listar os produtos`)
            }
            else{
                resolve (resultado)
            }
        })
    })
        
    }


 function lancamentos(){
    return new Promise((resolve,reject)=>{
        con.query(`select * from produto Order By id_produto desc limit 0,30`, (erro,resultado)=>{
            if(erro){
                reject (`Erro ao listar os produtos`)
            }
            else{
                resolve (resultado)
            }
        })
    })
        
}

function livrosDigitais(){
    return new Promise((resolve,reject)=>{
        con.query(`select produto.*,categoria.* from produto inner join categoria where categoria.titulo_categoria='Livros Digitais' order by produto.id_produto desc limit 0,8`, (erro,resultado)=>{
            if(erro){
                reject (`Erro ao listar os produtos`)
            }
            else{
                resolve (resultado)
            }
        })
    })
        
    }




    function buscarPorId(id){
    return new Promise((resolve,reject)=>{
        con.query(`select produto.*,categoria.* from produto inner join categoria on produto.id_categoria=categoria.id_categoria where produto.id_produto=${id}`, (erro,resultado)=>{
            if(erro){
                reject (`Erro ao listar os produtos`)
            }
            else{
                resolve (resultado)
            }
        })
    })
        
    }

 function pesquisarProduto(nome_produto){
    con.query(`select * from produto where nome_produto = ?`,nome_produto, (erro,resultado)=>{
        if(erro){
            return `Erro ao listar os produtos`
        }
        else{
            return resultado
        }
    })
}

module.exports = {
    cadastrar,
    listar,
    pesquisarProduto,
    lancamentos,
    livrosDigitais,
    
    buscarPorId
}
