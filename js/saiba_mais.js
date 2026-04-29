function trocafoto(foto) {
    const fotoPrincipal = document.getElementById("fotoprincipal");
    if (fotoPrincipal && foto) {
        fotoPrincipal.src = foto;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // Selecionamos o botão de ação (ajuste a classe se necessário, ex: .btn-primary ou .btn-saiba-mais)
    const botaoTreinar = document.querySelector('.btn-primary') || document.querySelector('button');

    if (botaoTreinar) {
        botaoTreinar.addEventListener('click', (e) => {
            // Se o botão estiver dentro de um <a>, evitamos o redirecionamento padrão para tratar o link via JS
            e.preventDefault();

            // 1. Localizar todos os cartões de informação
            const cards = document.querySelectorAll('.info-card');
            let enderecoTexto = "";

            // 2. Percorrer os cartões para achar o que tem o título "Endereço"
            cards.forEach(card => {
                const titulo = card.querySelector('h3');
                if (titulo && titulo.textContent.trim() === "Endereço") {
                    // Pegamos o primeiro <p> que aparece logo após o h3
                    const paragrafoEndereco = card.querySelector('p');
                    if (paragrafoEndereco) {
                        enderecoTexto = paragrafoEndereco.textContent.trim();
                    }
                }
            });

            // 3. Caso não encontre (por segurança), define um valor padrão ou avisa
            if (!enderecoTexto) {
                console.warn("Endereço não encontrado no HTML.");
                enderecoTexto = "Unidade Selecionada"; 
            }

            // 4. Redireciona para a página de planos levando o endereço na URL
            // O encodeURIComponent serve para proteger caracteres especiais como vírgulas e espaços
            window.location.href = `plano.html?unidade=${encodeURIComponent(enderecoTexto)}`;
        });
    }
});