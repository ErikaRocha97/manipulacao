let listaNumeros = [];
let tamanhoLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

// let titulo = document.querySelector("h1");
// titulo.innerHTML = "Hora do Desafio";

// let paragrafo = document.querySelector("p");
// paragrafo.innerHTML = "Escolha um número entre 1 e 10.";

//exibir texto na tela
function manipularTag(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;
  // responsiveVoice.speak(texto, "Brazilian Portuguese Female", { rate: 1.2 });
}

function mensagemInicial() {
  manipularTag("h1", "Hora do Desafio");
  manipularTag("p", "Escolha um número entre 1 e 10.");
}

mensagemInicial();

function gerarNumeroAleatorio() {
  let numeroEscolhido = parseInt(Math.random() * tamanhoLimite + 1);
  let tamanhoLista = listaNumeros.length;

  // verificar se a lista está cheia
  if (tamanhoLista == tamanhoLimite) {
    listaNumeros = [];
  }
  // verificar se o elemento já está na lista
  if (listaNumeros.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio();
  } else {
    // inserir numero na lista
    listaNumeros.push(numeroEscolhido);
    console.log(listaNumeros);
    return numeroEscolhido;
  }
}

function limparCampo() {
  document.querySelector("input").value = "";
}

//função que vai executar ao clicar no botão
function verificarChute() {
  let chute = document.querySelector("input").value;
  if (chute == numeroSecreto) {
    // se acertar
    manipularTag("h1", "Acertou!");
    let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
    let mensagemTentativas = `Você adivinhou o número secreto com ${tentativas} ${palavraTentativa}.`;
    manipularTag("p", mensagemTentativas);
    // habilitar botão reiniciar
    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    // se errar
    if (chute > numeroSecreto) {
      manipularTag("h1", "Errou!");
      manipularTag("p", "O número correto é menor.");
    } else {
      manipularTag("h1", "Errou!");
      manipularTag("p", "O número correto é maior.");
    }
  }
  tentativas++;
  limparCampo();
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  limparCampo();
  tentativas = 1;
  mensagemInicial();
  document.getElementById("reiniciar").setAttribute("disabled", true);
}
