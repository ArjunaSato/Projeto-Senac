// Esta função será disparada pelo onload do body
function iniciarPaginaPlanos() {
    console.log("Iniciando carregamento dos planos...");

    fetch("http://localhost:5000/acad/fit/plano") 
        .then(res => res.json())
        .then(res => {
            if (res.sucesso && res.dados) {
                const container = document.getElementById("container-planos");
                if (!container) return;

                container.innerHTML = ""; 

                res.dados.forEach(plano => {
                    // --- CÁLCULOS DE PREÇO ---
                    const precoCheio = parseFloat(plano.preco);
                    const porcentagemDesconto = parseFloat(plano.desconto) || 0;
                    const precoFinal = precoCheio - (precoCheio * porcentagemDesconto / 100);

                    // --- LÓGICA DE LISTA PARA A DESCRIÇÃO ---
                    // Separamos a descrição por vírgulas vindas do banco
                    const beneficios = plano.descricao.split(',');
                    let listaItensHtml = '';

                    beneficios.forEach(item => {
                        if (item.trim() !== "") {
                            listaItensHtml += `
                                <li style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 0.85rem; color: #4b5563;">
                                    <i class="fa-solid fa-check" style="color: #ea580c; font-size: 0.75rem;"></i>
                                    <span>${item.trim()}</span>
                                </li>`;
                        }
                    });

                    // --- RENDERIZAÇÃO DO CARD ---
                    container.innerHTML += `
                        <div class="card">
                            <div class="card-header">
                                <input type="radio" name="plano" id="${plano.id_plano}" value="${plano.plano}">
                                <label for="${plano.id_plano}">${plano.plano}</label>
                            </div>
                            
                            <ul class="detalhe" style="list-style: none; padding: 0; margin: 15px 0;">
                                ${listaItensHtml}
                            </ul>
                            
                            <div class="area-preco">
                                <span class="preco-antigo">R$ ${precoCheio.toFixed(2).replace('.', ',')}</span>
                                <div class="olha-o-preco">
                                    <span class="valor">R$ ${precoFinal.toFixed(2).replace('.', ',')}*</span>
                                    <span class="desconto">${plano.desconto}% OFF</span>
                                </div>
                                <p class="subtexto">Os ${plano.quantidade_meses} primeiros meses, depois R$${precoCheio.toFixed(2).replace('.',',')}/mês</p>
                                <p>12 meses de fidelidade</p>
                                <p>Taxa adesão R$ 39,90</>
                            </div>
                        </div>
                    `;
                });
            }
        })
        .catch(err => console.error("Erro ao carregar planos:", err));
}


// Sua função de clique do botão continua igual fora da função de carregamento
document.querySelector(".botao").onclick = () => {
    const selecionado = document.querySelector('input[name="plano"]:checked');
    const urlParams = new URLSearchParams(window.location.search);
    const unidadeOriginal = urlParams.get('unidade') || "";

    if (selecionado) {
        const idPlano = selecionado.id; 
        const nomePlano = selecionado.value;
        window.location.href = `resgistro_teste.html?plano=${idPlano}&nomePlano=${encodeURIComponent(nomePlano)}&unidade=${encodeURIComponent(unidadeOriginal)}`;
    } else {
        alert("Selecione um plano!");
    }
};