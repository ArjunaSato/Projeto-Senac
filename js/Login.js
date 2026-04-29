const email = document.getElementById("email")
const senha = document.getElementById("senha")
const btnlogin = document.getElementById("botao")
 
 
 
 
btnlogin.onclick = () => {
   const emailDigitado = document.getElementById("email").value;
    const senhaDigitada = document.getElementById("senha").value;
 
    fetch("http://localhost:5000/acad/fit/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json" // ESSA LINHA É OBRIGATÓRIA
    },
    body: JSON.stringify({
        email: emailDigitado,
        senha: senhaDigitada
    })
})
    .then((response) => response.json())
    .then((dados) => {
    if (dados.sucesso) {
        localStorage.setItem("token", dados.token);
       
        const usuarioLogado = {
            id: dados.id,   // AGORA O ID VAI SER SALVO!
            nome: dados.nome,
            email: dados.email
        };
       
        localStorage.setItem("usuario_logado", JSON.stringify(usuarioLogado));
        window.location.href = "perfil_tavez.html";
    } else {
            alert(dados.msg);
        }
        console.log(dados);
    })
    .catch((erro) => console.error(`Erro ao tentar executar a api ${erro}`));
};
 

// /*Estamos criando variáveis constantes para referenciar os controles
// do formulário para obter os dados digitados em cada controle.
// Assim, podemos cadastrar o que for digitado pelo usuário. */

// const email = document.getElementById("email")
// const senha = document.getElementById("senha")
// const btnlogin = document.getElementById("botao")

// let us = {
//     nome:"",
//     email:"",
//     senha:""
// }



// /*Ao clicar no botão btnlogin, é disparada uma função
// que realiza uma requisição(chamada) para o backend.
// Para fazer a chamada do backend, estamos usando o comando
// fetch(buscar), este comando nos permite chamar uma url para 
// efetuar o login.
// O comando fetch tem:
//  url,
//  método de envio (POST, GET, PUT, DELETE),
//  headers: são os cabeçalhos. Tipo de dado que será
//  enviado e outros, como por exemplo token,
//  body: corpo da requisição. temos que usar o comando
//  JSON.stringify para pegar o texto que foi passado pelo
//  formulário e passa para o formato json.
//  Depois que os dados são enviado, o servidor responde
//  e esta resposta nós conseguimos pegar o comando "response" 
//  e usamos a função json() para a variável response.
//  O comando then(então) é usado quando o a resposta do servidor 
//  back dá certo. Sendo assim, estamos exibindo o resultado na 
//  tela de console.
//  Caso tenha algum problema com a requisição o comando catch
//  é executado e exibe o erro em tela de console.*/

// btnlogin.onclick=()=>{
//     if(email.value.indexOf("@")==-1){
//     us.nome = email.value
//     us.email=""
//     us.senha = senha.value
// }
// else {
//     us.nome = ""
//     us.email = email.value
//     us.senha = senha.value
// }


//     fetch("http://localhost:5000/acad/fit/login",{
//         method:"POST",
//         headers:{
//             "accept":"application/json",
//             "content-type":"application/json"
//         },
//         body:JSON.stringify(us)
//     })
//     .then((response)=>response.json())
//     .then((dados)=>{
       
//         if(dados.sucesso){
//             // alert(dados.msg)
//             window.location.href="perfil.html"
//         }
//         else{
//             alert(dados.msg)
//         }
//         console.log(dados)
//     })
//     .catch((erro)=>console.error(`Erro ao tentar executar a api ${erro}`))
// }













//================================= Script de mudar de página ============================

//Fazer uma referência a cada botão de navegação
// const start = document.getElementById("avancar")
// const logar = document.getElementsByTagName("input")[3];
// const setavoltar = document.getElementById("setavoltar");


// if(start != null){
//     start.onclick =() =>{
//     window.location.href="login.html"
// }
// }

// if(logar != null){
//     logar.onclick = ()=>{
//     window.location.href="registro.html";
// }
// }


// if(setavoltar != null){
//     setavoltar.onclick=()=>{
//     window.location.href="index.html";
// }
// }
