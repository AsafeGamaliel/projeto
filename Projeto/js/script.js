// =========================================================
// PEDRA, PAPEL E TESOURA - Projeto Prático ARQPGW2
// =========================================================

// ---------- Constantes do jogo ----------
const OPCOES = ["pedra", "papel", "tesoura"];

const EMOJIS = {
    pedra: "✊",
    papel: "✋",
    tesoura: "✌️"
};

// Pontos de cada resultado
const PONTOS = {
    vitoria: 3,
    empate: 1,
    derrota: 0
};

// Chaves usadas no localStorage
const CHAVE_NOME = "ppt_nome";
const CHAVE_PONTUACAO = "ppt_pontuacao";
const CHAVE_ESTATISTICAS = "ppt_estatisticas";
const CHAVE_FONTE = "ppt_fonte";
const CHAVE_TEMA = "ppt_tema";

// Expressão regular para validar o nome:
//  ^                  -> início do texto
//  [A-Za-zÀ-ÿ]        -> o 1º caractere deve ser uma letra (aceita acentos)
//  [A-Za-zÀ-ÿ0-9 _-]  -> os demais podem ser letras, números, espaço, _ ou -
//  {2,19}             -> mais 2 a 19 caracteres (total de 3 a 20)
//  $                  -> fim do texto
const REGEX_NOME = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9 _-]{2,19}$/;

// Limites do tamanho da fonte (em pixels)
const FONTE_MIN = 12;
const FONTE_MAX = 26;
const FONTE_PADRAO = 16;

// Temas disponíveis (na ordem em que o botão alterna)
const TEMAS = ["claro", "escuro", "contraste"];
const NOMES_TEMAS = { claro: "Claro", escuro: "Escuro", contraste: "Alto contraste" };

// ---------- Estado do jogo ----------
let nomeJogador = "";
let pontuacao = 0;
let estatisticas = { vitorias: 0, empates: 0, derrotas: 0 };
let jogadaEscolhida = null;
let tamanhoFonte = FONTE_PADRAO;
let temaAtual = "claro";

// ---------- Elementos da página ----------
const telaIdentificacao = document.getElementById("telaIdentificacao");
const telaJogo = document.getElementById("telaJogo");
const formNome = document.getElementById("formNome");
const inputNome = document.getElementById("inputNome");
const erroNome = document.getElementById("erroNome");
const spanNomeJogador = document.getElementById("nomeJogador");
const spanPontuacao = document.getElementById("pontuacao");
const spanVitorias = document.getElementById("qtdVitorias");
const spanEmpates = document.getElementById("qtdEmpates");
const spanDerrotas = document.getElementById("qtdDerrotas");
const botoesOpcao = document.querySelectorAll(".opcao");
const btnJogar = document.getElementById("btnJogar");
const textoJogadas = document.getElementById("textoJogadas");
const textoResultado = document.getElementById("textoResultado");
const btnZerar = document.getElementById("btnZerar");
const btnTrocarJogador = document.getElementById("btnTrocarJogador");
const btnAumentarFonte = document.getElementById("btnAumentarFonte");
const btnDiminuirFonte = document.getElementById("btnDiminuirFonte");
const btnTema = document.getElementById("btnTema");


// =========================================================
// 1 - IDENTIFICAÇÃO DO JOGADOR
// =========================================================

// Retorna true se o nome passar na expressão regular
function validarNome(nome) {
    return REGEX_NOME.test(nome);
}

// Chamada quando o formulário de nome é enviado
function entrarNoJogo(evento) {
    evento.preventDefault(); // impede a página de recarregar

    const nome = inputNome.value.trim(); // remove espaços do início e do fim

    if (!validarNome(nome)) {
        erroNome.textContent = "Nome inválido! Use de 3 a 20 caracteres, começando com uma letra.";
        inputNome.classList.add("invalido");
        inputNome.focus();
        return;
    }

    erroNome.textContent = "";
    inputNome.classList.remove("invalido");

    nomeJogador = nome;
    salvarDados();
    mostrarTelaJogo();
}

// Esconde a tela de nome e mostra a tela do jogo
function mostrarTelaJogo() {
    telaIdentificacao.classList.add("escondido");
    telaJogo.classList.remove("escondido");
    atualizarPlacar();
}

// Esconde a tela do jogo e volta para a tela de nome
function mostrarTelaIdentificacao() {
    telaJogo.classList.add("escondido");
    telaIdentificacao.classList.remove("escondido");
    inputNome.value = "";
    inputNome.focus();
}


// =========================================================
// 2 - EXECUÇÃO DO JOGO
// =========================================================

// Marca a opção que o jogador clicou
function selecionarJogada(evento) {
    const botao = evento.currentTarget;
    jogadaEscolhida = botao.dataset.jogada; // lê o atributo data-jogada

    // Remove a seleção de todos os botões e marca só o clicado
    botoesOpcao.forEach(function (b) {
        b.classList.remove("selecionada");
        b.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("selecionada");
    botao.setAttribute("aria-pressed", "true");

    btnJogar.disabled = false;
}

// O computador sorteia aleatoriamente uma das três opções
function sortearJogadaComputador() {
    const indice = Math.floor(Math.random() * OPCOES.length);
    return OPCOES[indice];
}

// Compara as jogadas e retorna "vitoria", "empate" ou "derrota"
function verificarResultado(jogador, computador) {
    if (jogador === computador) {
        return "empate";
    }

    // Situações em que o jogador vence
    if ((jogador === "pedra" && computador === "tesoura") ||
        (jogador === "papel" && computador === "pedra") ||
        (jogador === "tesoura" && computador === "papel")) {
        return "vitoria";
    }

    return "derrota";
}

// Executa uma rodada completa
function jogar() {
    if (jogadaEscolhida === null) {
        return;
    }

    const jogadaComputador = sortearJogadaComputador();
    const resultado = verificarResultado(jogadaEscolhida, jogadaComputador);

    atualizarPontuacao(resultado);
    mostrarResultado(jogadaEscolhida, jogadaComputador, resultado);
    salvarDados();
}

// Mostra na tela o que cada um jogou e o resultado
function mostrarResultado(jogador, computador, resultado) {
    textoJogadas.textContent =
        nomeJogador + ": " + EMOJIS[jogador] + " " + jogador +
        "  ×  Computador: " + EMOJIS[computador] + " " + computador;

    const mensagens = {
        vitoria: "Você venceu! +3 pontos",
        empate: "Empate! +1 ponto",
        derrota: "Você perdeu! +0 pontos"
    };

    textoResultado.textContent = mensagens[resultado];
    textoResultado.className = "texto-resultado " + resultado; // aplica a cor
}


// =========================================================
// 3 - PONTUAÇÃO
// =========================================================

// Soma os pontos de acordo com o resultado da rodada
function atualizarPontuacao(resultado) {
    pontuacao = pontuacao + PONTOS[resultado];

    if (resultado === "vitoria") {
        estatisticas.vitorias++;
    } else if (resultado === "empate") {
        estatisticas.empates++;
    } else {
        estatisticas.derrotas++;
    }

    atualizarPlacar();
}

// Escreve o nome, a pontuação e as estatísticas na tela
function atualizarPlacar() {
    spanNomeJogador.textContent = nomeJogador;
    spanPontuacao.textContent = pontuacao;
    spanVitorias.textContent = estatisticas.vitorias;
    spanEmpates.textContent = estatisticas.empates;
    spanDerrotas.textContent = estatisticas.derrotas;
}

// Volta a pontuação para zero (mantém o jogador)
function zerarPontuacao() {
    if (!confirm("Deseja realmente zerar a pontuação?")) {
        return;
    }
    pontuacao = 0;
    estatisticas = { vitorias: 0, empates: 0, derrotas: 0 };
    atualizarPlacar();
    limparResultado();
    salvarDados();
}

// Apaga o jogador atual e volta para a tela de nome
function trocarJogador() {
    if (!confirm("Trocar de jogador? A pontuação atual será apagada.")) {
        return;
    }
    nomeJogador = "";
    pontuacao = 0;
    estatisticas = { vitorias: 0, empates: 0, derrotas: 0 };
    localStorage.removeItem(CHAVE_NOME);
    localStorage.removeItem(CHAVE_PONTUACAO);
    localStorage.removeItem(CHAVE_ESTATISTICAS);
    limparResultado();
    mostrarTelaIdentificacao();
}

// Limpa a área de resultado e a seleção dos botões
function limparResultado() {
    jogadaEscolhida = null;
    btnJogar.disabled = true;
    botoesOpcao.forEach(function (b) {
        b.classList.remove("selecionada");
        b.setAttribute("aria-pressed", "false");
    });
    textoJogadas.textContent = 'Escolha uma opção e clique em "Jogar!"';
    textoResultado.textContent = "";
    textoResultado.className = "texto-resultado";
}


// =========================================================
// 4 - PERSISTÊNCIA DOS DADOS (localStorage)
// =========================================================

// Salva nome, pontuação e estatísticas no navegador
function salvarDados() {
    localStorage.setItem(CHAVE_NOME, nomeJogador);
    localStorage.setItem(CHAVE_PONTUACAO, pontuacao);
    // localStorage só guarda texto, por isso o objeto vira JSON
    localStorage.setItem(CHAVE_ESTATISTICAS, JSON.stringify(estatisticas));
}

// Lê os dados salvos quando a página é aberta
function carregarDados() {
    const nomeSalvo = localStorage.getItem(CHAVE_NOME);
    const pontuacaoSalva = localStorage.getItem(CHAVE_PONTUACAO);
    const estatisticasSalvas = localStorage.getItem(CHAVE_ESTATISTICAS);

    if (pontuacaoSalva !== null) {
        pontuacao = parseInt(pontuacaoSalva) || 0;
    }

    if (estatisticasSalvas !== null) {
        estatisticas = JSON.parse(estatisticasSalvas);
    }

    // Se já existe um jogador salvo, vai direto para o jogo
    if (nomeSalvo !== null && validarNome(nomeSalvo)) {
        nomeJogador = nomeSalvo;
        mostrarTelaJogo();
    }
}


// =========================================================
// 5 - ACESSIBILIDADE
// =========================================================

// Aplica o tamanho da fonte no <html> (todo o CSS usa "rem")
function aplicarFonte() {
    document.documentElement.style.fontSize = tamanhoFonte + "px";
    localStorage.setItem(CHAVE_FONTE, tamanhoFonte);
}

function aumentarFonte() {
    if (tamanhoFonte < FONTE_MAX) {
        tamanhoFonte = tamanhoFonte + 2;
        aplicarFonte();
    }
}

function diminuirFonte() {
    if (tamanhoFonte > FONTE_MIN) {
        tamanhoFonte = tamanhoFonte - 2;
        aplicarFonte();
    }
}

// Coloca a classe do tema no <body> (o CSS muda as cores)
function aplicarTema() {
    document.body.classList.remove("tema-escuro", "tema-contraste");

    if (temaAtual === "escuro") {
        document.body.classList.add("tema-escuro");
    } else if (temaAtual === "contraste") {
        document.body.classList.add("tema-contraste");
    }

    btnTema.textContent = "Tema: " + NOMES_TEMAS[temaAtual];
    localStorage.setItem(CHAVE_TEMA, temaAtual);
}

// Passa para o próximo tema: claro -> escuro -> alto contraste -> claro
function alternarTema() {
    const posicao = TEMAS.indexOf(temaAtual);
    temaAtual = TEMAS[(posicao + 1) % TEMAS.length];
    aplicarTema();
}

// Carrega as preferências de acessibilidade salvas
function carregarPreferencias() {
    const fonteSalva = parseInt(localStorage.getItem(CHAVE_FONTE));
    if (fonteSalva >= FONTE_MIN && fonteSalva <= FONTE_MAX) {
        tamanhoFonte = fonteSalva;
    }

    const temaSalvo = localStorage.getItem(CHAVE_TEMA);
    if (TEMAS.includes(temaSalvo)) {
        temaAtual = temaSalvo;
    }

    aplicarFonte();
    aplicarTema();
}


// =========================================================
// INICIALIZAÇÃO - liga os eventos aos botões
// =========================================================
function iniciar() {
    formNome.addEventListener("submit", entrarNoJogo);

    botoesOpcao.forEach(function (botao) {
        botao.addEventListener("click", selecionarJogada);
    });

    btnJogar.addEventListener("click", jogar);
    btnZerar.addEventListener("click", zerarPontuacao);
    btnTrocarJogador.addEventListener("click", trocarJogador);

    btnAumentarFonte.addEventListener("click", aumentarFonte);
    btnDiminuirFonte.addEventListener("click", diminuirFonte);
    btnTema.addEventListener("click", alternarTema);

    carregarPreferencias();
    carregarDados();
}

iniciar();
