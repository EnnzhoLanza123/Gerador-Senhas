// Conjuntos de caracteres utilizados pelo gerador

const LETRAS_MAIUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const LETRAS_MINUSCULAS = "abcdefghijklmnopqrstuvwxyz";

const NUMEROS = "0123456789";

const SIMBOLOS = "!@#$%&*()-_=+[]{};:,.<>?/|";

function obterCaracteres(opcoes) {

    let caracteres = "";

    if (opcoes.maiusculas) {
        caracteres += LETRAS_MAIUSCULAS;
    }

    if (opcoes.minusculas) {
        caracteres += LETRAS_MINUSCULAS;
    }

    if (opcoes.numeros) {
        caracteres += NUMEROS;
    }

    if (opcoes.simbolos) {
        caracteres += SIMBOLOS;
    }

    return caracteres;

}
