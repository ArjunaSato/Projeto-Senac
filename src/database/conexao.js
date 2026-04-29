const config = require("../config/config.js")

require("dotenv").config()

// Importar o módulo do banco de dados MySQL2
const mysql = require("mysql2")

// Passar as configurações para estabelecer a conexão.
// Vamos usar o comando export para disponibilizar a conexão
// com o banco de dados com os module.
const conexao = mysql.createConnection(config)

module.exports = conexao