
const pesquisa = document.getElementById("pesquisa");

const jogos = document.querySelectorAll(".jogo-item");

const mensagem = document.getElementById("mensagem");

const botoesCategoria = document.querySelectorAll(".category-card");

const mostrarTodos = document.getElementById("mostrarTodos");


// FILTRO DE JOGOS

function filtrarJogos(categoria) {

    const texto = pesquisa.value.toLowerCase();

    let encontrados = 0;

    jogos.forEach(function (jogo) {

        const nome = jogo.textContent.toLowerCase();

        const tipo = jogo.dataset.categoria;

        const correspondeTexto = nome.includes(texto);

        const correspondeCategoria =
            categoria === "todos" || tipo === categoria;

        if (correspondeTexto && correspondeCategoria) {

            jogo.style.display = "";

            encontrados++;

        } else {

            jogo.style.display = "none";

        }

    });


    if (encontrados === 0) {

        mensagem.textContent = "Nenhum jogo encontrado.";

    } else {

        mensagem.textContent = "";

    }

}


// PESQUISAR JOGO

pesquisa.addEventListener("input", function () {

    filtrarJogos("todos");

});


// FILTRAR CATEGORIAS

botoesCategoria.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const categoria = botao.dataset.filtro;

        filtrarJogos(categoria);

        document.getElementById("jogos").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// MOSTRAR TODOS OS JOGOS

mostrarTodos.addEventListener("click", function () {

    pesquisa.value = "";

    filtrarJogos("todos");

    document.getElementById("jogos").scrollIntoView({
        behavior: "smooth"
    });

});
