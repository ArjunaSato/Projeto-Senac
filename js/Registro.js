// URLs conforme configurado no seu routes.js

const URL_OBJETIVOS = "http://localhost:5000/acad/fit/objetivo";
const URL_CADASTRO = "http://localhost:5000/acad/fit/cadastrar";

async function carregarDadosIniciais() {
    try {
        

        // --- BUSCANDO OBJETIVOS ---
        const resObjs = await fetch(URL_OBJETIVOS);
        const corpoObjs = await resObjs.json();
        
        const selectObjetivo = document.getElementById("objetivo");

        if (corpoObjs.msg) {
            corpoObjs.msg.map((item) => {
                // No seu Model Cliente.js a coluna é id_modalidade
                selectObjetivo.innerHTML += `<option value="${item.id_modalidade}">${item.descricao}</option>`;
            });
        }

    } catch (erro) {
        // Aqui evitamos o erro "c is not defined" usando console.error completo
        console.error("Erro ao carregar os dados iniciais:", erro);
    }
}

// FUNÇÃO DE CADASTRO
const btnBotao = document.getElementById("botao");

btnBotao.onclick = async () => {
    const dadosAluno = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        senha: document.getElementById("senha").value,
        cpf: document.getElementById("cpf").value,
        rg: document.getElementById("rg").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        sexo: document.getElementById("sexo").value,
        data_nascimento: document.getElementById("data-nascimento").value,
        
        id_objetivo: document.getElementById("objetivo").value
    };

    try {
        const response = await fetch(URL_CADASTRO, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dadosAluno)
        });

        const resultado = await response.json();

        if (resultado.sucesso) {
            alert(resultado.msg);
            window.location.href = "login.html";
        } else {
            alert("Erro ao cadastrar: " + (resultado.msg || "Verifique os dados"));
        }
    } catch (erro) {
        console.error("Erro na requisição de cadastro:", erro);
    }
};

// Inicia a carga dos selects
window.onload = carregarDadosIniciais;
