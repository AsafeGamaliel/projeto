# 04 – JavaScript: constantes, estado e elementos da página

O começo do `script.js` **não executa nenhuma ação visível**. Ele prepara três coisas:
1. **Constantes**: valores fixos do jogo.
2. **Estado**: variáveis que mudam durante o jogo.
3. **Elementos**: "atalhos" para os elementos do HTML.

---

## 1. `const` × `let`

| | `const` | `let` |
|---|---------|-------|
| Pode receber outro valor depois? | **Não** | Sim |
| Usamos para | Valores fixos e referências aos elementos | Estado do jogo (pontuação, nome…) |

```js
const PONTOS = 3;
PONTOS = 5;      // ERRO: Assignment to constant variable

let pontuacao = 0;
pontuacao = 3;   // OK
```

> **Por que não `var`?** `var` é a forma antiga. Tem escopo de função (vaza de blocos `if`/`for`) e pode ser redeclarada sem erro. `let` e `const` têm escopo de bloco e são mais seguras.

**Convenção de nomes:** constantes de configuração em `MAIUSCULAS_COM_UNDERLINE` (`FONTE_MAX`); variáveis e funções em `camelCase` (`jogadaEscolhida`, `validarNome`).

---

## 2. Constantes do jogo

```js
const OPCOES = ["pedra", "papel", "tesoura"];
```
**Array** (lista) com as 3 jogadas. Cada item tem uma **posição (índice)** começando em **0**:

| Índice | Valor |
|--------|-------|
| `OPCOES[0]` | `"pedra"` |
| `OPCOES[1]` | `"papel"` |
| `OPCOES[2]` | `"tesoura"` |

`OPCOES.length` = 3. Usado no sorteio do computador.

```js
const EMOJIS = {
    pedra: "✊",
    papel: "✋",
    tesoura: "✌️"
};
```
**Objeto**: conjunto de pares **chave: valor**. Funciona como um "dicionário".
- `EMOJIS.pedra` → `"✊"`
- `EMOJIS["papel"]` → `"✋"`

A forma com colchetes permite usar uma **variável** como chave: se `jogador = "tesoura"`, então `EMOJIS[jogador]` → `"✌️"`. É assim que usamos em `mostrarResultado()`.

```js
const PONTOS = {
    vitoria: 3,
    empate: 1,
    derrota: 0
};
```
A tabela de pontos **exigida no PDF**. Em vez de escrever vários `if`, fazemos `PONTOS[resultado]`: se `resultado = "vitoria"`, devolve 3.
Vantagem: para mudar a pontuação, altera-se **um único lugar**.

```js
const CHAVE_NOME = "ppt_nome";
const CHAVE_PONTUACAO = "ppt_pontuacao";
const CHAVE_ESTATISTICAS = "ppt_estatisticas";
const CHAVE_FONTE = "ppt_fonte";
const CHAVE_TEMA = "ppt_tema";
```
Nomes das "gavetas" do `localStorage`. O prefixo `ppt_` (Pedra Papel Tesoura) evita conflito com outros projetos abertos no mesmo endereço (ex.: outro trabalho que também salve `"nome"`).
Usar constantes evita erro de digitação: se escrevêssemos `"ppt_nome"` em vários lugares e errássemos um, o bug seria difícil de achar.

```js
const REGEX_NOME = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9 _-]{2,19}$/;
```
Expressão regular de validação do nome. **Explicada em detalhe em [05-js-identificacao-regex.md](05-js-identificacao-regex.md).**

```js
const FONTE_MIN = 12;
const FONTE_MAX = 26;
const FONTE_PADRAO = 16;
```
Limites do tamanho da fonte, em pixels. Impede que a fonte fique ilegível (muito pequena) ou quebre o layout (muito grande). 16px é o padrão dos navegadores.

```js
const TEMAS = ["claro", "escuro", "contraste"];
const NOMES_TEMAS = { claro: "Claro", escuro: "Escuro", contraste: "Alto contraste" };
```
- `TEMAS`: array na **ordem** em que o botão alterna.
- `NOMES_TEMAS`: objeto que traduz o código interno para o texto exibido no botão (`NOMES_TEMAS["contraste"]` → `"Alto contraste"`).

---

## 3. Estado do jogo

**Estado** = as informações que mudam enquanto o jogo roda. Estão declaradas no topo, fora de qualquer função, para que **todas as funções** consigam ler e alterar (escopo **global** do arquivo).

```js
let nomeJogador = "";
```
Nome do jogador atual. Começa como texto vazio.

```js
let pontuacao = 0;
```
Pontuação acumulada.

```js
let estatisticas = { vitorias: 0, empates: 0, derrotas: 0 };
```
Objeto com 3 contadores. Agrupar num objeto facilita salvar tudo de uma vez no localStorage (com `JSON.stringify`).

```js
let jogadaEscolhida = null;
```
A jogada que o jogador **selecionou** (`"pedra"`, `"papel"` ou `"tesoura"`).
`null` significa "**nada escolhido ainda**". A função `jogar()` verifica isso antes de rodar.

> **`null` × `undefined`:** `undefined` é "nunca recebeu valor"; `null` é "vazio de propósito". Usamos `null` para deixar a intenção clara.

```js
let tamanhoFonte = FONTE_PADRAO;
let temaAtual = "claro";
```
Preferências de acessibilidade atuais. Começam no padrão e podem ser substituídas pelo que estiver salvo.

---

## 4. Elementos da página (DOM)

```js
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
const btnJogar = document.getElementById("btnJogar");
const textoJogadas = document.getElementById("textoJogadas");
const textoResultado = document.getElementById("textoResultado");
const btnZerar = document.getElementById("btnZerar");
const btnTrocarJogador = document.getElementById("btnTrocarJogador");
const btnAumentarFonte = document.getElementById("btnAumentarFonte");
const btnDiminuirFonte = document.getElementById("btnDiminuirFonte");
const btnTema = document.getElementById("btnTema");
```

### O que é o DOM
**DOM (Document Object Model)** é a representação do HTML como **objetos JavaScript**. Cada tag vira um objeto que o JS pode ler e modificar (texto, classes, atributos).

### `document.getElementById("id")`
- `document`: objeto que representa a página inteira.
- `getElementById`: busca o elemento com aquele `id`. Retorna **o elemento** ou `null` se não existir.

Guardamos cada elemento em uma constante **uma vez só**, no início. Assim:
1. Não precisamos buscar de novo toda vez (mais eficiente).
2. O código fica mais curto: `btnJogar.disabled = false` em vez de `document.getElementById("btnJogar").disabled = false`.

São `const` porque **a referência ao elemento nunca muda** (o botão é sempre o mesmo botão). O que muda é o *conteúdo* dele, e isso é permitido.

> Prefixos ajudam a lembrar o tipo: `btn` = botão, `span` = elemento de texto do placar, `tela` = section, `input` = campo.

### `document.querySelectorAll(".opcao")`

```js
const botoesOpcao = document.querySelectorAll(".opcao");
```
- `querySelectorAll` aceita qualquer **seletor CSS** (`.classe`, `#id`, `tag`…) e retorna **todos** os elementos que combinam.
- Retorna um **NodeList** (parecido com array) com os 3 botões de jogada.
- Usamos `botoesOpcao.forEach(...)` para percorrer os três.

| Método | Busca por | Retorna |
|--------|-----------|---------|
| `getElementById("x")` | id | 1 elemento (ou `null`) |
| `querySelector(".x")` | seletor CSS | o **primeiro** que combina |
| `querySelectorAll(".x")` | seletor CSS | **todos** (NodeList) |

### Por que isso funciona
O `<script>` está no **final do `<body>`**. Quando essas linhas rodam, todo o HTML já foi lido e os elementos existem. Se o script estivesse no `<head>`, todas essas constantes seriam `null` e o jogo quebraria ao tentar usar `btnJogar.addEventListener` (erro: *Cannot read properties of null*).
