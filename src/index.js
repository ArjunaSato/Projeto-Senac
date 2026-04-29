// Chamar os arquivo de configuração das variáveis de ambiente
require("dotenv").config()
// importar o módulo do servidor express
const express = require("express")
// importar o módulo do cors
const cors = require("cors")

// importar o módulo de rotas
const routes = require("./routes/routes.js")

// Criar instância do servidor
const app = express()



// Transitar com conteúdo JSON na aplicação
app.use(express.json())

// Aplicar o módulo do cors
app.use(cors())

// Rota para cadastrar a categoria
app.use("/acad/fit",routes)

app.listen(process.env.HOST_PORT,()=>
    console.log(`Servidor online em http://${process.env.HOST_IP}:${process.env.HOST_PORT}`)
)