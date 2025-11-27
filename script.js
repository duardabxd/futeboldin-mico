let cardContainer = document.querySelector("#cards");
let searchInput = document.querySelector("#input-busca");
let searchButton = document.querySelector("#botao-busca");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
}

searchButton.addEventListener("click", realizarBusca);

searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        realizarBusca();
    }
});

function realizarBusca() {
    const termo = searchInput.value.toLowerCase();

    const filtrados = dados.filter(item =>
        item.nome.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo) ||
        item.historia.toLowerCase().includes(termo)
    );

    renderizarCards(filtrados);
}

function renderizarCards(lista) {
    cardContainer.innerHTML = "";

    if (lista.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum time encontrado.</p>";
        return;
    }

    lista.forEach(dado => {
        let article = document.createElement("article");
        article.classList.add("card");

        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p class="descricao">${dado.descricao}</p>
            <p>${dado.historia}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;

        cardContainer.appendChild(article);
    });
}

iniciarBusca();
