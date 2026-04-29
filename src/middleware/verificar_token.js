require('dotenv').config()
const jwt = require('jsonwebtoken');

function verifica_token(req, res, next) {
    // 1. Tenta pegar o token de diferentes lugares possíveis no cabeçalho
    let tk = req.headers.token || req.headers['authorization'];

    // 2. Verifica se o token existe
    if (!tk) {
        return res.status(401).send({ msg: "Usuário não autenticado. Fazer login" });
    }

    // 3. Limpa o token (remove a palavra 'Bearer ' se ela existir)
    // Criamos a variável 'tokenLimpo' aqui para que ela exista na próxima linha
    const tokenLimpo = tk.startsWith('Bearer ') ? tk.split(' ')[1] : tk;

    // 4. Verifica o token usando a chave secreta do seu .env
    jwt.verify(tokenLimpo, process.env.JWT_KEY, (erro, dado) => {
        if (erro) {
            console.error("Erro na verificação do JWT:", erro.message);
            return res.status(401).send({ msg: "Token inválido ou expirado" });
        }
        
        // 5. Salva os dados no 'req' para que o Controller possa usar (como o id_aluno)
        req.usuarioId = dado.id;
        
        next(); // Autoriza a seguir para o Controller
    });
}

module.exports = verifica_token;