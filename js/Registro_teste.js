const API_BASE = "http://localhost:5000/acad/fit";
const URL_PLANOS = `${API_BASE}/plano`; 
const URL_ENVIAR = `${API_BASE}/enviar`;

// --- NOVA FUNÇÃO PARA DADOS LOGADOS ---
function preencherDadosLogado() {
    const dadosUsuario = localStorage.getItem("usuario_logado");

    if (dadosUsuario) {
        const usuario = JSON.parse(dadosUsuario);

        const campoNome = document.getElementById("nome");
        const campoEmail = document.getElementById("email");

        // Preenche apenas os dois campos
        if (usuario.nome) campoNome.value = usuario.nome;
        if (usuario.email) campoEmail.value = usuario.email;

        // Opcional: tornar apenas leitura para evitar alterações
        campoNome.readOnly = true;
        campoEmail.readOnly = true;
    }
}

async function carregarDados() {
    try {
        // 1. Preenche os dados do usuário primeiro
        preencherDadosLogado();

        const res = await fetch(URL_PLANOS);
        const json = await res.json();

        if (!json.sucesso || !json.dados) return;

        const listaDePlanos = json.dados;
        const selectForm = document.getElementById("plano");
        const enderecoExibicao = document.querySelector(".unidade-end");

        // Preencher o Select
        selectForm.innerHTML = '<option value="" disabled selected>Selecione um plano</option>';
        listaDePlanos.forEach(item => {
            const option = document.createElement("option");
            option.value = item.id_plano;
            option.textContent = item.plano;
            selectForm.appendChild(option);
        });

        const atualizarVisual = (id) => {
            const info = listaDePlanos.find(p => p.id_plano == id);
            if (!info) return;

            // Inserindo a quantidade_meses conforme solicitado anteriormente
            const labelFidelidade = document.querySelector(".preco-linha span strong");
            if (labelFidelidade) {
                labelFidelidade.textContent = `Válido por ${info.quantidade_meses}`;
            }

            document.getElementById("detalhes-plano-nome").textContent = info.plano;
            
            const resumoDesc = document.getElementById("detalhes-plano-desc");
            const beneficios = info.descricao.split(',');
            resumoDesc.innerHTML = beneficios.map(b => `
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
                    <i class="fa-solid fa-check" style="color: #ea580c;"></i>
                    <span>${b.trim()}</span>
                </div>
            `).join('');

            const precoOriginal = parseFloat(info.preco);
            const desconto = parseFloat(info.desconto) || 0;
            const valorFinalPrimeira = precoOriginal - (precoOriginal * (desconto / 100));

            const linhas = document.querySelectorAll(".preco-linha");
            linhas[0].querySelector(".valor-destaque").textContent = `R$ ${valorFinalPrimeira.toFixed(2).replace('.', ',')}`;
            linhas[1].querySelector(".valor-normal").textContent = `R$ ${precoOriginal.toFixed(2).replace('.', ',')}/mês`;
        };

        selectForm.addEventListener("change", (e) => atualizarVisual(e.target.value));

        // Lógica de URL (Plano e Unidade)
        const urlParams = new URLSearchParams(window.location.search);
        const unidadeUrl = urlParams.get('unidade');
        if (unidadeUrl && enderecoExibicao) enderecoExibicao.textContent = decodeURIComponent(unidadeUrl);

        const planoUrl = urlParams.get('plano');
        if (planoUrl) {
            selectForm.value = planoUrl;
            atualizarVisual(planoUrl);
        }

    } catch (e) {
        console.error("Erro ao carregar dados:", e);
    }
}

window.onload = () => {

    carregarDados()
    // 1. Recupera os dados do usuário logado
    const dadosGeral = localStorage.getItem("usuario_logado");
    
    if (dadosGeral) {
        const usuario = JSON.parse(dadosGeral);

        // 2. Preenche o campo NOME (id="nome")
        const campoNome = document.getElementById("nome");
        if (campoNome && usuario.nome) {
            campoNome.value = usuario.nome;
        }

        // 3. Preenche o campo EMAIL (id="email")
        const campoEmail = document.getElementById("email");
        if (campoEmail && usuario.email) {
            campoEmail.value = usuario.email;
            // Opcional: campoEmail.readOnly = true; // Impede o usuário de mudar o email logado
        }
    }
};

// O resto do seu código de envio (onSubmit) continua igual...

// Lógica de Envio (onSubmit) permanece a mesma...

// Lógica de Envio
document.getElementById("formulario-contato").onsubmit = async (e) => {
    e.preventDefault();

    // 1. VERIFICAÇÃO DE SEGURANÇA: O usuário está logado?
    const token = localStorage.getItem("token");
    const usuarioLogado = localStorage.getItem("usuario_logado");

    if (!token || !usuarioLogado) {
        alert("Ação negada! Você precisa estar logado para realizar uma matrícula.");
        window.location.href = "login.html"; // Redireciona imediatamente
        return; // Interrompe a execução da função aqui
    }

    // 2. Se passou pela verificação, prossegue com o envio
    const btn = document.getElementById("botao");
    btn.textContent = "ENVIANDO...";
    btn.disabled = true;

    const body = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        id_plano: document.getElementById("plano").value,
        mensagem: document.getElementById("mensagem").value
    };

    try {
        const res = await fetch(URL_ENVIAR, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "token": token // É boa prática enviar o token no header também
            },
            body: JSON.stringify(body)
        });
        
        const result = await res.json();
        
        if (result.sucesso) {
            alert("Matrícula realizada com sucesso!");
            // Como já verificamos que ele está logado no início, 
            // podemos mandar direto para o perfil.
            window.location.href = "perfil_tavez.html";
        } else {
            alert("Erro ao enviar: " + result.msg);
        }

    } catch (err) {
        console.error(err);
        alert("Erro de conexão com o servidor.");
    } finally {
        btn.textContent = "FINALIZAR MATRÍCULA";
        btn.disabled = false;
    }
};