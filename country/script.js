async function carregarPiada() {

    try {

        const resposta = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const dados = await resposta.json();

        document.getElementById("pergunta").textContent =
            dados.setup;

        document.getElementById("resposta").textContent =
            dados.punchline;

    } catch (erro) {

        document.getElementById("pergunta").textContent =
            "Erro ao carregar a piada.";

        console.error(erro);

    }
}