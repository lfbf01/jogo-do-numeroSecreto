let listaDeNumerosSorteados = [];
let numeroLimite = 10;

function gerarNumeroAleatorio() {
    let numeroSorteado = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if(listaDeNumerosSorteados.includes(numeroSorteado)) {
        return gerarNumeroAleatorio();
    }
    else{
        listaDeNumerosSorteados.push(numeroSorteado);
        return numeroSorteado;
    }
}

let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Digite um número de 1 a 10');
}

exibirMensagemInicial();


function verificarChute() {
    let chute = document.querySelector('input').value;

    if(chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentaiva = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela('p', mensagemTentaiva);
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('chute1').setAttribute('disabled', true);
    }
    else if(chute > numeroSecreto){
        let mensagemChute = `O número secreto é menor que ${chute}`;
        exibirTextoNaTela('p', mensagemChute);
        limparCampo();
    }
    else{
        let mensagemChute = `O número secreto é maior que ${chute}`;
        exibirTextoNaTela('p', mensagemChute);
        limparCampo();
    }
    tentativas++;
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    document.getElementById('chute1').removeAttribute('disabled');
}