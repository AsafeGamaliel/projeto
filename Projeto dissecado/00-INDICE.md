# Projeto Dissecado – Índice e Roteiro de Estudo

Este material explica **cada linha** do projeto *Pedra, Papel e Tesoura* (pasta `Projeto/`).
O objetivo é que, ao final, você consiga abrir qualquer arquivo do projeto e explicar o que cada linha faz e **por que** ela está ali.

## Ordem recomendada de leitura

| # | Arquivo | O que você vai aprender |
|---|---------|-------------------------|
| 01 | [01-visao-geral.md](01-visao-geral.md) | Estrutura de pastas, como os 3 arquivos se conectam, o fluxo do jogo do início ao fim |
| 02 | [02-html.md](02-html.md) | Todo o `index.html`, tag por tag, atributo por atributo |
| 03 | [03-css.md](03-css.md) | Todo o `style.css`: variáveis, temas, layout, `rem`, flexbox, grid, media query |
| 04 | [04-js-constantes-estado-elementos.md](04-js-constantes-estado-elementos.md) | Início do `script.js`: constantes, variáveis de estado e captura dos elementos |
| 05 | [05-js-identificacao-regex.md](05-js-identificacao-regex.md) | **Requisito 1** – validação do nome com expressão regular e troca de telas |
| 06 | [06-js-execucao-do-jogo.md](06-js-execucao-do-jogo.md) | **Requisito 2** – escolha da jogada, sorteio do computador, regras e resultado |
| 07 | [07-js-pontuacao.md](07-js-pontuacao.md) | **Requisito 3** – soma de pontos, placar, zerar e trocar jogador |
| 08 | [08-js-localstorage.md](08-js-localstorage.md) | **Requisito 4** – salvar e carregar dados com `localStorage` e JSON |
| 09 | [09-js-acessibilidade.md](09-js-acessibilidade.md) | **Requisito 5** – aumentar/diminuir fonte e alternar temas |
| 10 | [10-js-inicializacao-eventos.md](10-js-inicializacao-eventos.md) | A função `iniciar()`, eventos e a ordem em que tudo acontece |
| 11 | [11-conceitos-javascript.md](11-conceitos-javascript.md) | Glossário dos conceitos de JS usados (DOM, eventos, `const`/`let`, callbacks…) |
| 12 | [12-perguntas-apresentacao.md](12-perguntas-apresentacao.md) | Perguntas prováveis do professor, com respostas |

## Mapa rápido: requisito do PDF → onde está no código

| Requisito do PDF | HTML | CSS | JavaScript |
|------------------|------|-----|------------|
| 1 – Identificação (regex, exibir nome) | `#telaIdentificacao`, `#formNome`, `#nomeJogador` | `.erro`, `input.invalido`, `.escondido` | `REGEX_NOME`, `validarNome()`, `entrarNoJogo()` |
| 2 – Execução (botão jogar, jogadas, resultado) | `.opcao`, `#btnJogar`, `#areaResultado` | `.opcoes`, `.opcao.selecionada`, `.texto-resultado.*` | `selecionarJogada()`, `sortearJogadaComputador()`, `verificarResultado()`, `jogar()`, `mostrarResultado()` |
| 3 – Pontuação (3 / 1 / 0) | `#pontuacao`, `.estatisticas` | `.info-jogador`, `.estatisticas` | `PONTOS`, `atualizarPontuacao()`, `atualizarPlacar()` |
| 4 – localStorage (nome, pontuação) | — | — | `salvarDados()`, `carregarDados()` |
| 5 – Acessibilidade (fonte, tema) | `.barra-acessibilidade`, `aria-*` | variáveis de cor, `rem`, `.tema-escuro`, `.tema-contraste` | `aumentarFonte()`, `diminuirFonte()`, `alternarTema()`, `carregarPreferencias()` |

## Dica de estudo

1. Leia um `.md` com o arquivo de código correspondente aberto ao lado.
2. Depois de ler, tente explicar **em voz alta** a função sem olhar o material.
3. Abra o jogo no navegador, aperte **F12** → aba **Console** e **Application → Local Storage** para ver os dados mudando enquanto joga.
4. Faça pequenas alterações (ex.: mudar a vitória para 5 pontos) e veja o efeito. Quem altera, entende.
