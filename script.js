// VARIÁVEIS

let tempo = 0;
let tempoInicial = 0;
let intervalo = null;
let pausado = false;

// SELETORES HTML

const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const campoTempo = document.querySelector("#tempoInicial");

const botaoIniciar = document.querySelector("#iniciar");
const botaoPausar = document.querySelector("#pausar");
const botaoReiniciar = document.querySelector("#reiniciar");

const progresso = document.querySelector("#progresso");

// FUNÇÃO PARA INICIAR

botaoIniciar.addEventListener("click", function () {
    // DESAFIO 2: Impedir que existam vários intervalos.
    if (intervalo !== null) {
        alert("A contagem já está em andamento!");
        return;
    }

    // Só lê o input se NÃO estiver retomando de uma pausa
    if (!pausado) {
        // DESAFIO 1: Verificar se o tempo informado é válido (vazio, não inteiro ou <= 0)
        if (
            campoTempo.value.trim() === "" ||
            !Number.isInteger(Number(campoTempo.value)) ||
            Number(campoTempo.value) <= 0
        ) {
            alert("Digite um tempo inteiro maior que zero!");
            return;
        }

        tempo = Number(campoTempo.value);
        tempoInicial = tempo; // Salva o tempo original para o progresso e reinício
    }

    pausado = false;
    mensagem.textContent = "Contagem em andamento!";
    atualizarContador(); // Mostra o valor inicial imediatamente antes do 1º segundo passar

    // DESAFIO 3: Criar a contagem utilizando setInterval().
    intervalo = setInterval(function () {
        tempo--;
        atualizarContador();
    }, 1000);
});

// FUNÇÃO PARA PAUSAR

botaoPausar.addEventListener("click", function () {
    // Só pausa se houver uma contagem rodando
    if (intervalo !== null) {
        // DESAFIO 4: Interromper temporariamente a contagem.
        clearInterval(intervalo);
        intervalo = null;
        pausado = true;
        mensagem.textContent = "Contagem pausada!";
    }
});

// FUNÇÃO PARA REINICIAR

botaoReiniciar.addEventListener("click", function () {
    // DESAFIO 5: Parar a contagem e recuperar o tempo inicial.
    clearInterval(intervalo);
    intervalo = null;
    pausado = false;

    contador.classList.remove("pulsar");
    contador.className = "";
    document.body.style.background = "linear-gradient(135deg, #101827, #243b55)";

    if (tempoInicial > 0) {
        tempo = tempoInicial;
        mensagem.textContent = "Contagem reiniciada!";
        atualizarContador();
    } else {
        tempo = 0;
        contador.textContent = "00:00";
        progresso.style.width = "0%";
        mensagem.textContent = "Informe um tempo para começar!";
    }
});

// FUNÇÃO DE ATUALIZAÇÃO

function atualizarContador() {
    // DESAFIO 6: Atualizar o número apresentado na página.
    contador.textContent = tempo;

    // DESAFIO 7: Atualizar a barra de progresso usando o seletor #progresso do topo.
    let percentual = (tempo / tempoInicial) * 100;
    progresso.style.width = percentual + "%";

    // DESAFIO 8: Verificar se o tempo chegou a zero.
    if (tempo <= 0) {
        clearInterval(intervalo);
        intervalo = null;
        pausado = false;

        // DESAFIO 9: Apresentar a mensagem final.
        mensagem.textContent = "Tempo esgotado!";
    }
}
