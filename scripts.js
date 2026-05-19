// Classe do parquímetro
class Parquimetro {
    constructor(valorInserido) {
        this.valorInserido = valorInserido;
        this.tempoCalculado = null;
        this.troco = null;
    }

    // Cálculo do tempo de permanência
    calcularTempo() {
        if (this.valorInserido >= 1 && this.valorInserido < 1.75) { 
            this.tempoCalculado = "30 minutos" 
        } else if (this.valorInserido >= 1.75 && this.valorInserido < 3) { 
            this.tempoCalculado = "60 minutos" 
        } else if (this.valorInserido >= 3) { 
            this.tempoCalculado = "120 minutos"
        } else { 
            this.tempoCalculado = "Valor insuficiente" 
        }
    }

    // Cálculo do troco
    calcularTroco() {
        if (this.tempoCalculado === "30 minutos") { 
            this.troco = this.valorInserido - 1 
        } else if (this.tempoCalculado === "60 minutos") { 
            this.troco = this.valorInserido - 1.75 
        } else if (this.tempoCalculado === "120 minutos") {
             this.troco = this.valorInserido - 3 
        } else { 
            this.troco = null 
        }
    }

    // Script para exibir o resultado no site
    exibirResultado() {
        if (this.tempoCalculado === "Valor insuficiente") { 
            document.getElementById("resultado").innerHTML = "Valor insuficiente!";
            document.getElementById("troco").innerHTML = "💵Troco: R$0,00";
        } else { 
            document.getElementById("resultado").innerHTML = "🕒Tempo: " + this.tempoCalculado;
            document.getElementById("troco").innerHTML = "💵Troco: " + this.troco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
        }
    }
}

// Função para a realização do cálculo
function calcular() {
    const input = document.getElementById("valor").value.replace(",", ".");
    const valor = parseFloat(input);
    
    // Se o usúario digitar um valor inválido, o comando vai ser executado e solicitará que o usuário digite um valor válido
    if (isNaN(valor) || valor <= 0) {
        document.getElementById("resultado").innerHTML = "Digite um valor válido!";
        return;
    }

    const meuParquimetro = new Parquimetro(valor)
    meuParquimetro.calcularTempo();
    meuParquimetro.calcularTroco();
    meuParquimetro.exibirResultado();
    document.getElementById("valor").value = '';
}

document.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        calcular();
    }
});