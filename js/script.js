// Certifique-se que o nome do campo aqui seja o mesmo que vem do backend
function paginadetalhes(id) {
 
    window.location.href = `detalhes.html?id_produto=${id}`;
}
 
function trocafoto(foto) {
    document.getElementById("fotoprincipal").src = foto
}
 
function exibirfoto(foto) {
    foto = document.getElementById("fotoprincipal").src
    let img = document.getElementById("imagem")
    img.innerHTML = `<img src=${foto}>`
}
 
function carregarHome() {
    const lancamentos = document.getElementById("lancamentos");
 
    // Limpa e adiciona o cabeçalho
    lancamentos.innerHTML = `
        <h2>Nossa Loja</h2>
        <p>Nossa Loja Online entrega produtos para qualquer ocasião... </p>`;
 
    let linha = `<div class="row">`;
 
    fetch("http://127.0.0.1:5000/acad/fit/produto/lancamentos")
        .then((response) => response.json())
        .then((rs) => {
            // No backend você enviou como rs.msg
            rs.msg.map((item) => {
                // ATENÇÃO: Verifique se os nomes abaixo batem com o seu routes.js atual
                // Se no backend você usou { id, nome, preco }, use item.id, item.nome, etc.
                let card = `
                <div class="col-sm-3" onclick="paginadetalhes(${item.id_produto})">
                    <div class="card">
                        <img src="data:image/webp;base64,${item.fotocapa}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${item.nome_produto}</h5>
                            <p class="card-text"><strong>Fabricante:</strong>${item.autor_livro == null ? item.fabricante_produto : item.autor_livro}</p>
                            <h6 class="card-text">R$ ${item.preco}</h6>
                            <h6 class="card-text1" style="text-decoration: line-through;">De: R$ ${item.desconto}</h6>
                            <a href="#" onclick="adicionar(${item.id_produto})" >Adicionar no carrinho</a>
                        </div>
                    </div>
                </div>`;
                linha += card;
            });
            linha += `</div>`;
            lancamentos.innerHTML += linha;
        })
        .catch(err => console.error("Erro no fetch:", err));
}
 
 
function carregarDetalhes() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id_produto');
 
 
 
    const detalhesproduto = document.getElementById("detalhesproduto");
    if (!detalhesproduto) return;
 
    // Função para tratar o Base64
    const formatarImg = (img) => {
        if (!img || img === "null" || img === undefined) return "img/sem-foto.jpg";
        return img.startsWith("data:") ? img : `data:image/webp;base64,${img}`;
    };
 
    fetch("http://127.0.0.1:5000/acad/fit/produto/buscarporid/" + id)
        .then((response) => response.json())
        .then((rs) => {
 
 
            // 1. DEFINIR O ITEM (Isso resolve o ReferenceError)
            // Pegamos a primeira posição do array 'msg'
            const item = rs.msg[0];
 
            if (!item) {
                detalhesproduto.innerHTML = "Produto não encontrado.";
                return;
            }
 
            // 2. MONTAR O HTML (Agora o 'item' existe para as linhas abaixo)
            let card_img = `
                <div class="card col-md-6">
                    <img class="card-img-top " src="${formatarImg(item.fotocapa)}" id="fotoprincipal" >
                    <div class="card-body ">
                        <div class="miniatura ">
                            <img src="${formatarImg(item.fotocapa)}" onclick="trocafoto('${formatarImg(item.fotocapa)}')" >
                            <img src="${formatarImg(item.foto1)}" onclick="trocafoto('${formatarImg(item.foto1)}')" >
                            <img src="${formatarImg(item.foto2)}" onclick="trocafoto('${formatarImg(item.foto2)}')" >
                            <img src="${formatarImg(item.foto3)}" onclick="trocafoto('${formatarImg(item.foto3)}')" >
                        </div>
                    </div>
                </div>`;
 
            let card_tit_cont = `
                <div class="card col-md-6">
                    <div class="card-body">
                        <h3 class="card-title">${item.nome_produto}</h3>
                        <h6 class="text-muted mb-3"><strong>Fabricante:</strong> ${item.fabricante_produto || 'N/A'}</h6>
                        <p class="card-text">${item.descricao || 'Sem descrição.'}</p>
                    </div>
                </div>`;
 
            let card_preco = `
                <div class="card col-md-6">
                    <div class="card-body">
                        <h4 class="text-success">R$ ${item.preco}</h4>
                        <p class="small text-danger">Desconto: ${item.desconto}%</p>
                        <button class="btn btn-primary w-100 mb-2">Adicionar</button>
                        <button class="btn btn-success w-100">Comprar Agora</button>
                    </div>
                </div>`;
 
            detalhesproduto.innerHTML = `<div class="row w-100">${card_img}${card_tit_cont}${card_preco}</div>`;
        })
        .catch((err) => {
            console.error("Erro no Fetch de detalhes:", err);
        });
}
 
//  =============================================================
 
function carregarDadosPerfil() {
    // 1. Pega o nome que salvamos no login
 
    const nomeSalvo = localStorage.getItem("nomeUsuario")
    const token = localStorage.getItem("token")
 
    if (nomeSalvo) {
        document.getElementById("nome-aluno").innerText = nomeSalvo
 
    }
 
    // 2. Busca o Plano e outros dados no Backend usando o Token
    fetch("http://localhost:5000/acad/fit/perfil/dados", {
        method: "GET",
        headers: {
            "accept": "application/json",
            "token": token // Enviando o token para o middleware autenticar
        }
    })
        .then(response => response.json())
        .then(dados => {
            if (dados.sucesso) {
                // Preenche o plano (supondo que o backend retorne 'plano')
                document.getElementById("tipo-plano").innerText = dados.plano;
 
                // Se o backend já retornar a avaliação aqui, você já preenche:
                // carregarAvaliacao(dados.avaliacao);
            } else if (dados.msg === "Token inválido ou expirado") {
                window.location.href = "login.html"; // Expulsa se o token falhar
            }
        })
        .catch(erro => console.error("Erro ao carregar perfil:", erro));
}
 
// ===============================================================
 
function carregarGradeVisual() {
    const dadosGeral = localStorage.getItem("usuario_logado");
    if (!dadosGeral) return;
 
    const usuario = JSON.parse(dadosGeral);
   
    // --- LINHA ADICIONADA PARA EXIBIR O NOME ---
    if (usuario.nome) {
        const elementoNome = document.getElementById("nome");
        if (elementoNome) {
            elementoNome.innerText = usuario.nome;
        }
    }
    // -------------------------------------------
 
    const idBusca = usuario.id || usuario.id_aluno;
    const token = localStorage.getItem("token");
 
    if (idBusca) {
        fetch(`http://localhost:5000/acad/fit/aluno/grade/${idBusca}`, {
            method: "GET",
            headers: {
                "token": token,
                "Content-Type": "application/json"
            }
        })
        .then(res => {
            if (res.status === 401) {
                console.error("Erro 401: Token não enviado ou inválido.");
            }
            return res.json();
        })
        .then(rs => {
            console.log("--- DIAGNÓSTICO DE GRADE ---");
            if (rs.sucesso && rs.dados && rs.dados.length > 0) {
               
                document.querySelectorAll('.grade-horarios td').forEach(td => {
                    if(td.dataset.dia) td.innerHTML = "";
                });
 
                rs.dados.forEach(aula => {
                    const horaFormatada = aula.hora.substring(0, 5);
                    const seletor = `tr[data-hora="${horaFormatada}"] td[data-dia="${aula.dia}"]`;
                    const celula = document.querySelector(seletor);
 
                    if (celula) {
                        celula.innerHTML = `
                            <div class="aula-card">
                                <span class="modalidade-nome">${aula.modalidade}</span>
                                <span class="personal-nome">${aula.personal}</span>
                            </div>
                        `;
                    } else {
                        console.warn(`Não encontrei célula para: ${horaFormatada} na ${aula.dia}`);
                    }
                });
            } else {
                console.log("Nenhum dado de grade encontrado para este usuário.");
            }
        })
        .catch(err => {
            console.error("Erro na requisição da grade:", err);
        });
    }
}
 
 
 
 
async function carregarDados() {
    try {
        // --- BUSCANDO PLANOS ---
        const resPlanos = await fetch(URL_PLANOS);
        const corpoPlanos = await resPlanos.json();
 
        const selectPlano = document.getElementById("plano");
 
        // No seu routes.js você enviou como { msg: rs }
        if (corpoPlanos.msg) {
            corpoPlanos.msg.map((item) => {
                selectPlano.innerHTML += `<option value="${item.id_plano}">${item.plano}</option>`;
            });
        }
 
 
 
    } catch (erro) {
        // Aqui evitamos o erro "c is not defined" usando console.error completo
        console.error("Erro ao carregar os dados iniciais:", erro);
    }
}
 
// ===============================================horário ===========================
 
function carregarGradeHorarios() {
    const container = document.getElementById("tabela-dinamica-horarios");
    if (!container) return;
 
    fetch("http://127.0.0.1:5000/acad/fit/horario")
        .then(res => res.json())
        .then(rs => {
            // MUDANÇA 1: Verificação de segurança
            // Se o backend enviar { "msg": [...] }, pegamos o msg.
            // Se não, tentamos usar o próprio rs se ele já for uma lista.
            const dados = Array.isArray(rs) ? rs : (rs.msg || []);
 
            // MUDANÇA 2: Se 'dados' não for uma lista após a verificação, interrompe para não dar erro no filter
            if (!Array.isArray(dados)) {
                console.error("O backend não retornou uma lista válida:", rs);
                container.innerHTML = "<p>Erro ao processar horários.</p>";
                return;
            }
 
            const dias = [
                "Segunda-feira",
                "Terça-feira",
                "Quarta-feira",
                "Quinta-feira",
                "Sexta-feira",
                "Sábado"
            ];
 
            let htmlFinal = "";
 
            dias.forEach(dia => {
                // MUDANÇA 3: Garantimos que comparamos os nomes corretamente
                // Usamos .trim() para evitar que espaços invisíveis vindos do banco quebrem o filtro
                const horariosDoDia = dados.filter(h => h.semana && h.semana.trim() === dia);
 
                let itensHtml = "";
                horariosDoDia.forEach(h => {
                    itensHtml += `
                        <div class="item-horario">
                            <span class="horario-tempo">${h.horario_inicio} - ${h.horario_fim}</span>
                            <span class="modalidade-nome">${h.nome_modalidade}</span>
                        </div>
                    `;
                });
 
                const diaExibicao = dia.replace("-feira", "");
 
                htmlFinal += `
                    <div class="coluna-dia">
                        <div class="dia-titulo">${diaExibicao}</div>
                        ${itensHtml || '<p class="item-horario" style="font-size:0.8rem; color:gray;">Sem treinos</p>'}
                    </div>
                `;
            });
 
            container.innerHTML = htmlFinal;
        })
        .catch(err => {
            console.error("Erro ao carregar horários:", err);
            container.innerHTML = "<p>Servidor offline ou erro na conexão.</p>";
        });
}
// Chame a função no window.onload ou conforme sua lógica
 
// ===================================================
 
 
document.getElementById("formulario-contato").onsubmit = async (e) => {
    e.preventDefault();
 
    const token = localStorage.getItem("token");
   
    // Captura os elementos (Perfil ou Registro)
    const inputNome = document.getElementById("contato-nome") || document.getElementById("nome");
    const inputEmail = document.getElementById("contato-email") || document.getElementById("email");
    const inputTelefone = document.getElementById("contato-telefone") || document.getElementById("telefone");
    const inputPlano = document.getElementById("contato-plano") || document.getElementById("plano");
    const inputMensagem = document.getElementById("contato-mensagem") || document.getElementById("mensagem");
 
    // Monta o corpo com tratamento para números e campos vazios
    const body = {
        nome_completo: inputNome?.value || null,
        email: inputEmail?.value || null,
        telefone: inputTelefone?.value || "",
        // Se id_plano for vazio, envia null. Se tiver valor, converte para Inteiro.
        id_plano: (inputPlano && inputPlano.value) ? parseInt(inputPlano.value) : null,
        mensagem: inputMensagem?.value || ""
    };
 
    // LOG para você ver no console se os dados estão certos antes de enviar
    console.log("Dados sendo enviados:", body);
 
    try {
        const res = await fetch("http://localhost:5000/acad/fit/enviar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "token": token
            },
            body: JSON.stringify(body)
        });
       
        const result = await res.json();
        if (result.sucesso) {
            alert("Sucesso!");
            if(token){
                window.location.href = "perfil_tavez.html"
            }else{
                window.location.href="index.html"
            }
            
        } else {
            alert("Erro do servidor: " + result.msg);
        }
    } catch (err) {
        alert("Erro de conexão.");
    }
};
 
function carregarAvaliacao() {
    const token = localStorage.getItem("token");
 
    fetch("http://localhost:5000/acad/fit/perfil/dados", {
        method: "GET",
        headers: {
            "token": token, // O middleware verificar_token vai ler isso
            "accept": "application/json"
        }
    })
        // script.js
        .then(res => res.json())
        .then(res => {
            if (res.sucesso) {
                const d = res.dados;
 
                // Use os nomes que o SQL devolveu (sem o 'varchar')
                if (document.getElementById('peso')) document.getElementById('peso').innerText = d.peso || "--";
                if (document.getElementById('altura')) document.getElementById('altura').innerText = d.altura || "--";
                if (document.getElementById('data_avaliacao')) document.getElementById('data_avaliacao').innerText = d.data_avaliacao || "--";
                if (document.getElementById('nome_personal')) document.getElementById('nome_personal').innerText = d.nome_personal || "Não atribuído";
                if (document.getElementById('tipo-plano')) document.getElementById('tipo-plano').innerText = d.nome_plano || "Não Matriculado";
                if (document.getElementById('valor_massa_muscular')) document.getElementById('valor_massa_muscular').innerText = d.valor_massa_muscular || "Não atribuído";
                if (document.getElementById('abdomen')) document.getElementById('abdomen').innerText = d.abdomen || "Não atribuido"
                if (document.getElementById('triciptal')) document.getElementById('triciptal').innerText = d.triciptal || "Não atribuido"
                if (document.getElementById('peitoral')) document.getElementById('peitoral').innerText = d.peitoral || "Não atribuido"
                if (document.getElementById('cintura')) document.getElementById('cintura').innerText = d.cintura || "Não atribuido"
                if (document.getElementById('quadril')) document.getElementById('quadril').innerText = d.quadril || "Não atribuido"
                if (document.getElementById('braco_esquerdo')) document.getElementById('braco_esquerdo').innerText = d.braco_esquerdo || "Não atribuido"
                if (document.getElementById('braco_direito')) document.getElementById('braco_direito').innerText = d.braco_direito || "Não atribuido"
                if (document.getElementById('panturrilha')) document.getElementById('panturrilha').innerText = d.panturrilha || "Não atribuido"
                if (document.getElementById('nome_modalidade')) document.getElementById('nome_modalidade').innerText = d.nome_modalidade || "Não atribuido"
            }
        })
 
}
 
// Função para realizar o Logout
function realizarLogout() {
    // 1. Remove os dados específicos
    localStorage.removeItem("token");
    localStorage.removeItem("usuario_logado");
    localStorage.removeItem("nomeUsuario");
 
    // 2. Opcional: Limpar TUDO (caso queira garantir que nada sobrou)
    // localStorage.clear();
 
    // 3. Redireciona para a página principal ou login
    window.location.href = "index.html";
}
 
// Vincula a função ao botão quando a página carregar
const botaoSair = document.getElementById("btn-sair");
if (botaoSair) {
    botaoSair.onclick = () => {
        realizarLogout();
    };
}
 
window.onload = () => {
    // 1. Recupera os dados do localStorage (usado em várias partes)
    const dadosGeral = localStorage.getItem("usuario_logado");
    const token = localStorage.getItem("token");
 
    if (dadosGeral) {
        const usuario = JSON.parse(dadosGeral);
 
        // --- PARTE A: Preencher Nome no Cabeçalho (Bem-vindo, fulano) ---
        const elementoNomeHeader = document.getElementById("nome-aluno");
        if (elementoNomeHeader) {
            elementoNomeHeader.innerText = usuario.nome;
        }
 
        // --- PARTE B: Preencher Campos de Formulário (Perfil ou Registro) ---
        // Lista de IDs possíveis para os campos de Nome e Email
        const camposNomeIds = ["contato-nome", "nome"];
        const camposEmailIds = ["contato-email", "email"];
 
        camposNomeIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.value = usuario.nome;
                el.readOnly = true;
            }
        });
 
        camposEmailIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.value = usuario.email;
                el.readOnly = true;
            }
        });
    }
 
    // --- PARTE C: Gatilhos de Carregamento de Dados (Suas funções originais) ---
   
    // Se estiver na página de Detalhes
    if (document.getElementById("detalhesproduto")) {
        carregarDetalhes();
    }
   
    // Gatilho para a Grade de Horários
    if (document.getElementById("tabela-dinamica-horarios")) {
        carregarGradeHorarios();
    }
 
    // Gatilho para Avaliação Física
    if (document.getElementById("data_avaliacao")) {
        carregarAvaliacao();
    }
 
    // Gatilho para Lançamentos da Loja
    if (document.getElementById("lancamentos")) {
        carregarHome();
    }
 
    // Carregamento visual da grade
    carregarGradeVisual();
 
    // --- PARTE D: Proteção de Rota (Sessão Expirada) ---
    if (!token && window.location.pathname.includes("Perfil_tavez.html")) {
        alert("Sessão expirada. Por favor, faça login.");
        window.location.href = "login.html";
        return;
    }
};
 
 
// ===============================================================
 
 
 