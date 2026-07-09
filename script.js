const campoSenha = document.querySelector("#campo-senha");

const botaoDiminuir = document.querySelector("#diminuir");
const botaoAumentar = document.querySelector("#aumentar");

const textoQuantidade = document.querySelector(".parametro-senha__texto");

const checkMaiusculo = document.querySelector("#maiusculo");
const checkMinusculo = document.querySelector("#minusculo");
const checkNumero = document.querySelector("#numero");
const checkSimbolo = document.querySelector("#simbolo");

const entropiaTexto = document.querySelector("#entropia");
const tempoTexto = document.querySelector("#tempo");

const barraFraca = document.querySelector(".fraca");
const barraMedia = document.querySelector(".media");
const barraForte = document.querySelector(".forte");

let tamanhoSenha = 12;

textoQuantidade.textContent = tamanhoSenha;

botaoDiminuir.addEventListener("click", () => {

    if (tamanhoSenha > 4) {

        tamanhoSenha--;
        textoQuantidade.textContent = tamanhoSenha;
        gerarSenha();

    }

});

botaoAumentar.addEventListener("click", () => {

    if (tamanhoSenha < 32) {

        tamanhoSenha++;
        textoQuantidade.textContent = tamanhoSenha;
        gerarSenha();

    }

});

checkMaiusculo.addEventListener("change", gerarSenha);
checkMinusculo.addEventListener("change", gerarSenha);
checkNumero.addEventListener("change", gerarSenha);
checkSimbolo.addEventListener("change", gerarSenha);

function gerarSenha() {

    const caracteres = obterCaracteres({

        maiusculas: checkMaiusculo.checked,
        minusculas: checkMinusculo.checked,
        numeros: checkNumero.checked,
        simbolos: checkSimbolo.checked

    });

    if (caracteres.length === 0) {

        campoSenha.value = "";
        atualizarForca(0);
        return;

    }

    let senha = "";

    for (let i = 0; i < tamanhoSenha; i++) {

        const indice = Math.floor(Math.random() * caracteres.length);

        senha += caracteres[indice];

    }

    campoSenha.value = senha;

    calcularEntropia(caracteres.length);

}

function calcularEntropia(base) {

    const entropia = Math.round(tamanhoSenha * Math.log2(base));

    entropiaTexto.textContent = entropia;

    atualizarTempo(entropia);

    atualizarForca(entropia);

}

function atualizarTempo(entropia) {

    if (entropia < 40) {

        tempoTexto.textContent = "Poucos segundos";

    } else if (entropia < 60) {

        tempoTexto.textContent = "Alguns minutos";

    } else if (entropia < 80) {

        tempoTexto.textContent = "Alguns anos";

    } else {

        tempoTexto.textContent = "Milhões de anos";

    }

}

function atualizarForca(entropia) {

    barraFraca.style.background = "#0B2A52";
    barraMedia.style.background = "#0B2A52";
    barraForte.style.background = "#0B2A52";

    if (entropia < 45) {

        barraFraca.style.background = "#ff3b30";

    }

    else if (entropia < 70) {

        barraFraca.style.background = "#ffc107";
        barraMedia.style.background = "#ffc107";

    }

    else {

        barraFraca.style.background = "#00c853";
        barraMedia.style.background = "#00c853";
        barraForte.style.background = "#00c853";

    }

}

gerarSenha();
