// inicio do jogo mostrando um alerta de boas vindas
alert("Boas vindas ao jogo do número secreto!");
console.log("Início do jogo.");

// definir o numero máximo
let numeroMaximo = prompt("Defina o número máximo:");
console.log("Número máximo definido:", numeroMaximo);

// definir o número secreto
let numeroSecreto = parseInt(Math.random() * numeroMaximo) + 1;

// mostrar os números no console para facilitar o teste
console.log("Número secreto:", numeroSecreto);

// pedir um palpite ao usuário
let palpite;
let tentativas = 1;

// enquanto o palpite estiver errado, continuar pedindo um novo palpite
while (palpite != numeroSecreto) {
    palpite = prompt(`Escolha um número entre 1 e ${numeroMaximo}:`);
    console.log("Palpite:", palpite);
    // verificar se o palpite está correto
    if (palpite == numeroSecreto) {
        break;
    } else {
        if (palpite < numeroSecreto) {
            alert(`O número secreto é maior que ${palpite}.`);
            console.log("O usuário fez um palpite abaixo do número secreto.");
        } else {
            alert(`O número secreto é menor que ${palpite}.`);
            console.log("O usuário fez um palpite acima do número secreto.");
        }
        // incrementar o número de tentativas
        tentativas++;
        console.log("Número de tentativas:", tentativas -1);
    }
}

// consolidação da palavra tentativa ou tentativas
let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
alert(`Parabéns! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);
console.log(`O usuário acertou o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}.`);

// fim do jogo
console.log("Fim do jogo.");
