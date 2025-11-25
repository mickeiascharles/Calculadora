"use strict";
const visor = document.getElementById("visor");
function adicionarAoVisor(caractere) {
    if (visor) {
        visor.value += caractere;
    }
}
function limparVisor() {
    if (visor) {
        visor.value = "";
    }
}
function calcularResultado() {
    if (visor) {
        try {
            visor.value = eval(visor.value).toString();
        }
        catch (erro) {
            visor.value = "Erro";
        }
    }
}
function apagarUltimo() {
    if (visor) {
        visor.value = visor.value.slice(0, -1);
    }
}
window.adicionarAoVisor = adicionarAoVisor;
window.limparVisor = limparVisor;
window.calcularResultado = calcularResultado;
window.apagarUltimo = apagarUltimo;
