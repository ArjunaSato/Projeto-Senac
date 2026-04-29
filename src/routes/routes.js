// Criar as rotas de acesso a nossa api
const express = require("express")
const router = express.Router()


const verificaToken = require('../middleware/verificar_token.js'); // Importa o middleware
const cat_controller = require("../controllers/categoria_controllers.js")
const prod_controller = require("../controllers/produto_controllers.js")
const cli_controller = require("../controllers/cliente_controllers.js")


// ROTA PROTEGIDA (O middleware vai entre o endereço e o controller)
// O fluxo será: Requisição -> verificaToken -> exibirPerfil
// routes.js
router.get("/perfil/dados", verificaToken, cli_controller.exibirPerfil);

router.get("/aluno/grade/:id_aluno", verificaToken, cli_controller.modalidade_alunos)

// Rota para cadastrar categoria com o endpoint cadastrar
router.post("/categoria/cadastrar",(req,res)=>{
    let rs=cat_controller(req.body)
    res.send({msg:rs})
})

// Rota para listar as categorias cadastradas
router.get("/categoria/listar",async(req,res)=>{
    let rs = await cat_controller.listarCategoria()
    res.send({msg:rs})
})

router.post("/login",  cli_controller.logar)

//Rota para cadastrar produto com o endpoint cadastrar
router.post("/produto/cadastrar",(req,res)=>{
    let rs=prod_controller(req.body)
    res.send({msg:rs})
})

// Rota para listar as produtos cadastradas
router.get("/produto/listar",async(req,res)=>{
    let rs = await prod_controller.listarProduto()
    res.send({msg:rs})
})

// ROTA: Lançamentos
router.get("/produto/Lancamentos", async (req, res) => {
    const resultado = await prod_controller.listarLancamentos();
    // Se o controller já devolve formatado ou a msg de erro
    res.send({ msg: resultado });
});

// Rota para listar as produtos cadastradas
router.get("/produto/livrosdigitais",async(req,res)=>{
    let rs = await prod_controller.listarLivrosDigitais()
    res.send({msg:rs})
})

// Rota para listar as produtos cadastradas
router.get("/produto/livrosimportados",async(req,res)=>{
    let rs = await prod_controller.listarLivrosImportados()
    res.send({msg:rs})
})

// Rota para listar as produtos cadastradas
router.get("/produto/tecnologia",async(req,res)=>{
    let rs = await prod_controller.listarTecnologia()
    res.send({msg:rs})
})

// Rota para listar as produtos cadastradas
// ROTA: Buscar por ID
router.get("/produto/buscarporid/:id", async (req, res) => {
    const resultado = await prod_controller.listarbuscarPorId(req.params.id);
    if (resultado) {
        res.send({ msg: resultado });
    } else {
        res.status(404).send({ msg: "Produto não encontrado" });
    }
});


// Rota de Cadastro - CORRIGIDA
router.post("/cadastrar", (req, res) => {
    // Chamando a função correta dentro do objeto
    cli_controller.cadastrarCliente(req, res);
});

router.post("/enviar",(req,res)=>{
    cli_controller.cadastrarContato(req,res)
})

router.get("/avaliacao",cli_controller.listarAvaliacao)

router.get("/horario",cli_controller.listarHorarios)

router.get("/plano", cli_controller.listarPlanos);
router.get("/objetivo", cli_controller.listarObjetivos);


module.exports = router