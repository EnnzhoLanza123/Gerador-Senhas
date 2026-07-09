// Funcionalidades adicionais

const campoSenha = document.querySelector("#campo-senha");

campoSenha.addEventListener("click", copiarSenha);

async function copiarSenha() {

    if (!campoSenha.value) return;

    try {

        await navigator.clipboard.writeText(campoSenha.value);

        const senhaOriginal = campoSenha.value;

        campoSenha.value = "Senha copiada!";

        setTimeout(() => {

            campoSenha.value = senhaOriginal;

        }, 1000);

    } catch (erro) {

        console.error("Não foi possível copiar a senha.", erro);

    }

}
