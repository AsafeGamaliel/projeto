# 11 – Glossário de Conceitos JavaScript usados no projeto

Referência rápida. Cada conceito tem um exemplo **tirado do próprio projeto**.

---

## Variáveis e tipos

| Conceito | Explicação | Exemplo do projeto |
|----------|------------|--------------------|
| `const` | Variável que não pode receber outro valor | `const OPCOES = [...]` |
| `let` | Variável que pode mudar | `let pontuacao = 0;` |
| **string** | Texto, entre aspas | `"pedra"`, `'Escolha uma opção...'` |
| **number** | Número | `3`, `16` |
| **boolean** | `true` ou `false` | retorno de `REGEX_NOME.test(nome)` |
| **null** | "Vazio de propósito" | `let jogadaEscolhida = null;` |
| **NaN** | "Não é um número", resultado de conversão que falhou | `parseInt("abc")` |
| **array** | Lista ordenada, índice começa em 0 | `TEMAS[0]` → `"claro"` |
| **objeto** | Pares chave: valor | `PONTOS.vitoria` → `3` |
| **escopo global** | Variável declarada fora de funções, visível em todas | `pontuacao`, `nomeJogador` |
| **escopo local** | Variável declarada dentro de uma função, só existe ali | `const nome` em `entrarNoJogo` |

## Operadores

| Operador | Significado | Exemplo |
|----------|-------------|---------|
| `===` | Igual (valor **e** tipo) | `jogador === computador` |
| `!==` | Diferente (valor ou tipo) | `nomeSalvo !== null` |
| `&&` | E lógico | `jogador === "pedra" && computador === "tesoura"` |
| `\|\|` | OU lógico / valor padrão | `parseInt(x) \|\| 0` |
| `!` | NÃO lógico | `if (!validarNome(nome))` |
| `+` | Soma números **ou** junta textos | `tamanhoFonte + "px"` → `"18px"` |
| `++` | Soma 1 | `estatisticas.vitorias++` |
| `%` | Resto da divisão | `(posicao + 1) % TEMAS.length` |
| `<`, `>`, `<=`, `>=` | Comparações | `tamanhoFonte < FONTE_MAX` |

## Estruturas

| Conceito | Exemplo |
|----------|---------|
| `if / else if / else` | Contagem de estatísticas em `atualizarPontuacao` |
| **retorno antecipado** | `if (!confirm(...)) { return; }` |
| `forEach` | `botoesOpcao.forEach(function (b) { ... })` |

## Funções

| Conceito | Explicação | Exemplo |
|----------|------------|---------|
| **declaração** | Define a função (não executa) | `function jogar() { ... }` |
| **chamada** | Executa a função | `jogar();` |
| **parâmetro** | "Variável de entrada" da função | `nome` em `validarNome(nome)` |
| **argumento** | Valor passado na chamada | `validarNome("Ana")` |
| **return** | Devolve um valor e encerra a função | `return "empate";` |
| **função anônima** | Função sem nome, usada na hora | `function (b) { ... }` no `forEach` |
| **callback** | Função passada para outra chamar depois | `addEventListener("click", jogar)` |
| **função pura** | Só calcula, não altera nada fora dela | `verificarResultado` |

## Métodos nativos usados

| Método | O que faz | Onde |
|--------|-----------|------|
| `Math.random()` | Número aleatório entre 0 (incluso) e 1 (excluso) | `sortearJogadaComputador` |
| `Math.floor(x)` | Arredonda para baixo | `sortearJogadaComputador` |
| `texto.trim()` | Remove espaços do início e fim | `entrarNoJogo` |
| `regex.test(texto)` | `true` se o texto combina | `validarNome` |
| `parseInt(texto)` | Texto → número inteiro | `carregarDados`, `carregarPreferencias` |
| `JSON.stringify(obj)` | Objeto → texto | `salvarDados` |
| `JSON.parse(texto)` | Texto → objeto | `carregarDados` |
| `array.indexOf(x)` | Posição de `x` no array (ou -1) | `alternarTema` |
| `array.includes(x)` | `true` se `x` está no array | `carregarPreferencias` |
| `confirm(msg)` | Caixa OK/Cancelar → `true`/`false` | `zerarPontuacao`, `trocarJogador` |

## DOM (manipulação da página)

| Recurso | O que faz | Exemplo |
|---------|-----------|---------|
| `document` | A página inteira | — |
| `document.documentElement` | O elemento `<html>` | `aplicarFonte` |
| `document.body` | O elemento `<body>` | `aplicarTema` |
| `getElementById("id")` | Busca 1 elemento pelo id | todas as constantes de elementos |
| `querySelectorAll(".classe")` | Busca todos que combinam com o seletor | `botoesOpcao` |
| `.textContent` | Lê/escreve o texto do elemento | `spanPontuacao.textContent = pontuacao` |
| `.value` | Valor digitado num `<input>` | `inputNome.value` |
| `.classList.add/remove` | Adiciona/remove uma classe | `telaJogo.classList.remove("escondido")` |
| `.className` | Substitui **todas** as classes | `textoResultado.className = "texto-resultado " + resultado` |
| `.setAttribute(nome, valor)` | Altera um atributo | `b.setAttribute("aria-pressed", "false")` |
| `.dataset.x` | Lê atributo `data-x` | `botao.dataset.jogada` |
| `.disabled` | Liga/desliga um botão | `btnJogar.disabled = false` |
| `.style.prop` | Altera CSS inline | `document.documentElement.style.fontSize` |
| `.focus()` | Coloca o foco/cursor no elemento | `inputNome.focus()` |

## Eventos

| Recurso | O que faz |
|---------|-----------|
| `addEventListener(tipo, função)` | Executa a função quando o evento acontece |
| `"click"` | Clique (também disparado por Enter/Espaço num botão) |
| `"submit"` | Envio de formulário |
| `evento.preventDefault()` | Cancela o comportamento padrão (recarregar a página) |
| `evento.currentTarget` | Elemento que tem o ouvinte (o botão) |
| `evento.target` | Elemento exato clicado (pode ser o `<span>` de dentro) |

## Armazenamento

| Recurso | O que faz |
|---------|-----------|
| `localStorage.setItem(c, v)` | Grava |
| `localStorage.getItem(c)` | Lê (ou `null`) |
| `localStorage.removeItem(c)` | Apaga |
