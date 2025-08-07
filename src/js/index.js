// Gerador de conselhos com API

const botao = document.querySelector('.botao');
const subtitulo = document.querySelector('.subtitulo');
const textoConselho = document.querySelector(".texto-conselho")

async function buscarConselho() {
    try {
        const resposta = await fetch("https://api.adviceslip.com/advice");
        if (!resposta.ok) {
            throw new Error("Ocorreu um erro ao tentar buscar as informações da API");
        }

        const conteudoConselhos = await resposta.json();
        const idDoConselho = `Advice #${conteudoConselhos.slip.id}`;
        const conselhoText = `"${conteudoConselhos.slip.advice}"`;

        subtitulo.innerText = idDoConselho;
        textoConselho.innerText = conselhoText;

    } catch (error) {
        console.error("Erro ao tentar buscar informações da API", error);
    }

}

botao.addEventListener("click", buscarConselho);
buscarConselho();