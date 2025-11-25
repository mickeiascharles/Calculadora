const visor = document.getElementById("visor") as HTMLInputElement;

function adicionarAoVisor(caractere: string): void {
  if (visor) {
    visor.value += caractere;
  }
}

function limparVisor(): void {
  if (visor) {
    visor.value = "";
  }
}

function calcularResultado(): void {
  if (visor) {
    try {
      visor.value = eval(visor.value).toString();
    } catch (erro) {
      visor.value = "Erro";
    }
  }
}

function apagarUltimo(): void {
  if (visor) {
    visor.value = visor.value.slice(0, -1);
  }
}

(window as any).adicionarAoVisor = adicionarAoVisor;
(window as any).limparVisor = limparVisor;
(window as any).calcularResultado = calcularResultado;
(window as any).apagarUltimo = apagarUltimo;
