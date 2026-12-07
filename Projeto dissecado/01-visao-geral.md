# 01 – Visão Geral do Projeto

## 1. Estrutura de pastas

```
Projeto/
├── index.html      → a ESTRUTURA da página (o que existe na tela)
├── css/
│   └── style.css   → a APARÊNCIA (cores, tamanhos, posições)
└── js/
    └── script.js   → o COMPORTAMENTO (o que acontece quando clica)
```

O PDF exige que "todos os arquivos sejam organizados em pastas". Por isso separamos:

- **HTML** = esqueleto. Diz *o que* existe: um título, um formulário, botões.
- **CSS** = roupa. Diz *como* aparece: cor, tamanho, espaçamento.
- **JavaScript** = cérebro. Diz *o que acontece*: validar nome, sortear jogada, somar pontos.

Essa separação se chama **separação de responsabilidades**. Facilita manutenção: para mudar uma cor, você só mexe no CSS; para mudar uma regra, só no JS.

## 2. Como os três arquivos se conectam

Dentro do `index.html`:

```html
<link rel="stylesheet" href="css/style.css">   <!-- no <head>: carrega o CSS -->
...
<script src="js/script.js"></script>           <!-- no fim do <body>: carrega o JS -->
```

- O caminho `css/style.css` é **relativo**: parte da pasta onde o `index.html` está.
- O `<script>` fica **no final do `<body>`** de propósito: quando o navegador chega nele, todos os elementos HTML já foram criados, então o JS consegue encontrá-los com `document.getElementById(...)`. Se o script estivesse no `<head>`, os elementos ainda não existiriam e o `getElementById` retornaria `null`.

## 3. As duas "telas"

O jogo tem uma única página HTML, mas duas seções que funcionam como telas:

| Tela | id no HTML | Quando aparece |
|------|------------|----------------|
| Identificação | `telaIdentificacao` | Quando não há jogador salvo |
| Jogo | `telaJogo` | Depois que o nome é validado (ou se já havia um nome salvo) |

A troca é feita adicionando/removendo a classe CSS `escondido` (que tem `display: none`). Não existe troca de página; é tudo a mesma página.

## 4. Fluxo completo do jogo

```
Abre a página
   │
   ▼
iniciar()
   ├─ liga todos os botões às suas funções (addEventListener)
   ├─ carregarPreferencias()  → aplica fonte e tema salvos
   └─ carregarDados()         → tem nome salvo?
                                  ├─ NÃO → fica na tela de identificação
                                  └─ SIM → mostrarTelaJogo()
   │
   ▼
[Tela de identificação]
Usuário digita o nome e clica "Entrar"
   │
   ▼
entrarNoJogo()
   ├─ validarNome() com REGEX_NOME
   │     ├─ inválido → mostra erro, para aqui
   │     └─ válido   → salvarDados() e mostrarTelaJogo()
   ▼
[Tela do jogo]
Usuário clica em Pedra/Papel/Tesoura
   │
   ▼
selecionarJogada()  → guarda a escolha, destaca o botão, habilita "Jogar!"
   │
   ▼
Usuário clica "Jogar!"
   │
   ▼
jogar()
   ├─ sortearJogadaComputador()   → Math.random()
   ├─ verificarResultado()        → "vitoria" | "empate" | "derrota"
   ├─ atualizarPontuacao()        → +3 / +1 / +0  → atualizarPlacar()
   ├─ mostrarResultado()          → escreve na tela e pinta a cor
   └─ salvarDados()               → grava no localStorage
   │
   ▼
Usuário pode jogar de novo, zerar pontuação ou trocar jogador
```

## 5. Organização interna do `script.js`

O arquivo é dividido em blocos, na mesma ordem dos requisitos do PDF:

| Bloco | Conteúdo | Material |
|-------|----------|----------|
| Topo | Constantes, estado, elementos da página | [04](04-js-constantes-estado-elementos.md) |
| 1 | Identificação do jogador | [05](05-js-identificacao-regex.md) |
| 2 | Execução do jogo | [06](06-js-execucao-do-jogo.md) |
| 3 | Pontuação | [07](07-js-pontuacao.md) |
| 4 | Persistência (localStorage) | [08](08-js-localstorage.md) |
| 5 | Acessibilidade | [09](09-js-acessibilidade.md) |
| Fim | Inicialização | [10](10-js-inicializacao-eventos.md) |

## 6. Lista de todas as funções

| Função | Recebe | Retorna | Faz |
|--------|--------|---------|-----|
| `validarNome(nome)` | texto | `true`/`false` | Testa o nome na regex |
| `entrarNoJogo(evento)` | evento do submit | nada | Valida, salva e muda de tela |
| `mostrarTelaJogo()` | — | nada | Mostra a tela do jogo |
| `mostrarTelaIdentificacao()` | — | nada | Volta para a tela de nome |
| `selecionarJogada(evento)` | evento do clique | nada | Guarda a jogada escolhida |
| `sortearJogadaComputador()` | — | `"pedra"`/`"papel"`/`"tesoura"` | Sorteio aleatório |
| `verificarResultado(jogador, computador)` | 2 textos | `"vitoria"`/`"empate"`/`"derrota"` | Aplica as regras |
| `jogar()` | — | nada | Executa uma rodada inteira |
| `mostrarResultado(jogador, computador, resultado)` | 3 textos | nada | Escreve o resultado na tela |
| `atualizarPontuacao(resultado)` | texto | nada | Soma pontos e estatísticas |
| `atualizarPlacar()` | — | nada | Escreve placar na tela |
| `zerarPontuacao()` | — | nada | Zera pontos (mantém jogador) |
| `trocarJogador()` | — | nada | Apaga jogador e volta ao início |
| `limparResultado()` | — | nada | Limpa seleção e texto do resultado |
| `salvarDados()` | — | nada | Grava no localStorage |
| `carregarDados()` | — | nada | Lê do localStorage |
| `aplicarFonte()` | — | nada | Aplica e salva o tamanho da fonte |
| `aumentarFonte()` / `diminuirFonte()` | — | nada | +2px / −2px na fonte |
| `aplicarTema()` | — | nada | Aplica e salva o tema |
| `alternarTema()` | — | nada | Passa para o próximo tema |
| `carregarPreferencias()` | — | nada | Lê fonte e tema salvos |
| `iniciar()` | — | nada | Liga eventos e carrega tudo |

> **Dica:** funções que *retornam* algo (`validarNome`, `sortearJogadaComputador`, `verificarResultado`) são "funções puras": só calculam, não mexem na tela. As outras são "funções de ação": alteram a tela, variáveis ou o localStorage. Essa distinção impressiona em apresentação.
