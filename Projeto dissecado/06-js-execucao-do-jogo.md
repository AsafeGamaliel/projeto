# 06 – JavaScript: Execução do Jogo (Requisito 2)

> **PDF:** "Botão para jogar; Interface para realizar as jogadas; Indicação de vitória, derrota ou empate, conforme as regras do jogo. O sistema deverá utilizar funções JavaScript para organizar as funcionalidades." E: "O jogador joga contra o computador, que deve sortear aleatoriamente dentre as três opções."

Uma rodada tem **dois passos** do usuário:
1. Clicar em Pedra, Papel ou Tesoura → `selecionarJogada()`
2. Clicar em "Jogar!" → `jogar()`

---

## 1. `selecionarJogada(evento)` – escolher a opção

```js
function selecionarJogada(evento) {
    const botao = evento.currentTarget;
```
- `evento.currentTarget`: o elemento **onde o ouvinte de evento foi registrado**, ou seja, o botão `.opcao` clicado.
- **Por que `currentTarget` e não `target`?** Dentro do botão existe um `<span>` com o emoji. Se o usuário clicar exatamente no emoji, `evento.target` seria o **`<span>`**, não o botão, e não teria `data-jogada`. `currentTarget` é **sempre o botão**.

```js
    jogadaEscolhida = botao.dataset.jogada; // lê o atributo data-jogada
```
- `dataset` dá acesso a todos os atributos `data-*` do elemento.
- No HTML: `data-jogada="pedra"` → no JS: `botao.dataset.jogada` → `"pedra"`.
- Guarda na variável de estado global `jogadaEscolhida`.

```js
    botoesOpcao.forEach(function (b) {
        b.classList.remove("selecionada");
        b.setAttribute("aria-pressed", "false");
    });
```
- `forEach` percorre a lista e executa a função **para cada botão** (`b` é o botão da vez).
- Remove o destaque de **todos** os botões e marca todos como não pressionados.
- Isso garante que **só um** fique selecionado (se o jogador mudar de ideia, o anterior perde o destaque).

> A função passada para o `forEach` é uma **função anônima** (sem nome) usada como **callback**: o `forEach` a chama de volta para cada item.

```js
    botao.classList.add("selecionada");
    botao.setAttribute("aria-pressed", "true");
```
Marca **só o clicado**: o CSS `.opcao.selecionada` aplica a borda de destaque, e `aria-pressed="true"` avisa o leitor de tela.
`setAttribute(nome, valor)` altera qualquer atributo HTML.

```js
    btnJogar.disabled = false;
}
```
Habilita o botão "Jogar!", que começou com `disabled` no HTML.

---

## 2. `sortearJogadaComputador()` – o sorteio aleatório

```js
function sortearJogadaComputador() {
    const indice = Math.floor(Math.random() * OPCOES.length);
    return OPCOES[indice];
}
```

Vamos por partes, de dentro para fora:

| Expressão | Valor | Explicação |
|-----------|-------|------------|
| `Math.random()` | 0 ≤ x < 1 | Número decimal aleatório. **Nunca chega a 1**. Ex.: 0.7341 |
| `OPCOES.length` | 3 | Tamanho do array |
| `Math.random() * 3` | 0 ≤ x < 3 | Ex.: 0.7341 × 3 = 2.2023 |
| `Math.floor(...)` | 0, 1 ou 2 | **Arredonda para baixo**: 2.2023 → 2 |
| `OPCOES[2]` | `"tesoura"` | Pega o item daquela posição |

### Por que dá chances iguais
- De 0 a 0.999… → `floor` dá **0** → pedra
- De 1 a 1.999… → **1** → papel
- De 2 a 2.999… → **2** → tesoura

Cada faixa tem o mesmo tamanho (1/3), então cada opção tem **33,3%** de chance.

> **Por que `floor` e não `round`?** `Math.round` arredonda para o mais próximo: 0 a 0.49 → 0 (meia faixa), 0.5 a 1.49 → 1 (faixa inteira), 2.5 a 2.99 → 3 (índice que não existe!). Daria chances desiguais e às vezes `undefined`.

> **Por que `OPCOES.length` e não o número 3?** Se um dia adicionarmos "lagarto" e "Spock", o sorteio continua certo sem mexer nesta função.

O computador **não sabe** o que o jogador escolheu: o sorteio não recebe nenhum parâmetro. É justo.

---

## 3. `verificarResultado(jogador, computador)` – as regras

```js
function verificarResultado(jogador, computador) {
    if (jogador === computador) {
        return "empate";
    }
```
- Recebe as duas jogadas como **parâmetros**.
- `===` é **igualdade estrita**: compara valor **e** tipo. (O `==` converte tipos: `1 == "1"` é `true`; `1 === "1"` é `false`. Usar `===` evita surpresas.)
- Jogadas iguais → empate. O `return` sai da função imediatamente.

```js
    if ((jogador === "pedra" && computador === "tesoura") ||
        (jogador === "papel" && computador === "pedra") ||
        (jogador === "tesoura" && computador === "papel")) {
        return "vitoria";
    }
```
As regras do jogo:
- **Pedra quebra tesoura**
- **Papel embrulha pedra**
- **Tesoura corta papel**

Operadores lógicos:
- `&&` (**E**): as duas condições precisam ser verdadeiras.
- `||` (**OU**): basta uma das três situações ser verdadeira.
- Os parênteses agrupam cada par para deixar claro.

```js
    return "derrota";
}
```
Se não foi empate **e** não foi vitória, **só sobra derrota**. Não precisamos listar as 3 situações de derrota: isso é **eliminação**.

### Tabela verdade completa (9 combinações)

| Jogador ↓ / Computador → | pedra | papel | tesoura |
|--------------------------|-------|-------|---------|
| **pedra** | empate | derrota | **vitória** |
| **papel** | **vitória** | empate | derrota |
| **tesoura** | derrota | **vitória** | empate |

> **Comparação com o `bot.js` antigo:** lá havia 7 `if/else if` testando cada combinação. Aqui são só **2 `if`** + 1 retorno final, cobrindo as mesmas 9 combinações. Menos código, menos chance de erro.

**Função pura:** só recebe valores e devolve um resultado; não mexe na tela nem em variáveis globais. É fácil de testar: `verificarResultado("pedra", "tesoura")` → `"vitoria"`.

---

## 4. `jogar()` – a rodada completa

```js
function jogar() {
    if (jogadaEscolhida === null) {
        return;
    }
```
**Proteção (guarda):** se nenhuma jogada foi escolhida, não faz nada. O botão já fica desabilitado nesse caso, mas a verificação dupla deixa a função segura por si só.

```js
    const jogadaComputador = sortearJogadaComputador();
```
Chama o sorteio e guarda o resultado (`"pedra"`, `"papel"` ou `"tesoura"`).

```js
    const resultado = verificarResultado(jogadaEscolhida, jogadaComputador);
```
Passa as duas jogadas para as regras e recebe `"vitoria"`, `"empate"` ou `"derrota"`.

```js
    atualizarPontuacao(resultado);
    mostrarResultado(jogadaEscolhida, jogadaComputador, resultado);
    salvarDados();
}
```
1. Soma os pontos (ver [07](07-js-pontuacao.md)).
2. Mostra na tela quem jogou o quê e o resultado.
3. Salva no localStorage (ver [08](08-js-localstorage.md)).

`jogar()` é uma **função orquestradora**: ela não faz o trabalho pesado, só **chama as outras na ordem certa**. Isso é exatamente o "usar funções para organizar as funcionalidades" do PDF.

> Note que `jogadaEscolhida` **não é limpa** depois da rodada: o botão continua selecionado e o jogador pode clicar "Jogar!" várias vezes seguidas com a mesma jogada.

---

## 5. `mostrarResultado(jogador, computador, resultado)`

```js
function mostrarResultado(jogador, computador, resultado) {
    textoJogadas.textContent =
        nomeJogador + ": " + EMOJIS[jogador] + " " + jogador +
        "  ×  Computador: " + EMOJIS[computador] + " " + computador;
```
**Concatenação de strings** com `+`. Exemplo com jogador "Ana", pedra × tesoura:
```
"Ana" + ": " + "✊" + " " + "pedra" + "  ×  Computador: " + "✌️" + " " + "tesoura"
→ "Ana: ✊ pedra  ×  Computador: ✌️ tesoura"
```
`EMOJIS[jogador]` usa a variável como chave do objeto para pegar o emoji certo.

> Poderia ser escrito com **template string** (crases): `` `${nomeJogador}: ${EMOJIS[jogador]} ${jogador}` ``. O resultado é o mesmo.

```js
    const mensagens = {
        vitoria: "Você venceu! +3 pontos",
        empate: "Empate! +1 ponto",
        derrota: "Você perdeu! +0 pontos"
    };

    textoResultado.textContent = mensagens[resultado];
```
Objeto que mapeia o resultado para a frase. `mensagens["vitoria"]` → `"Você venceu! +3 pontos"`. Evita um `if/else` com três ramos.

```js
    textoResultado.className = "texto-resultado " + resultado; // aplica a cor
}
```
- `className` **substitui todas as classes** do elemento por esse texto.
- Resultado: `class="texto-resultado vitoria"` (ou `empate`, ou `derrota`).
- O CSS `.texto-resultado.vitoria { color: var(--vitoria); }` pinta de verde.
- Usamos `className` (e não `classList.add`) porque precisamos **remover a cor da rodada anterior**. Se usássemos `add`, depois de uma vitória e uma derrota o elemento teria as duas classes.
- Note o **espaço** depois de `"texto-resultado "`: sem ele, viraria `"texto-resultadovitoria"`.

Como a área tem `aria-live="polite"`, o leitor de tela lê o novo resultado automaticamente.

---

## 6. Sequência de uma rodada (exemplo)

```
Ana clica em "Papel"
  → selecionarJogada: jogadaEscolhida = "papel"; botão destacado; Jogar! habilitado

Ana clica em "Jogar!"
  → jogar()
      → sortearJogadaComputador()  → Math.random() = 0.12 → ×3 = 0.36 → floor = 0 → "pedra"
      → verificarResultado("papel", "pedra") → "vitoria"
      → atualizarPontuacao("vitoria") → pontuacao += 3; vitorias++
      → mostrarResultado(...) → "Ana: ✋ papel × Computador: ✊ pedra" / "Você venceu! +3 pontos" (verde)
      → salvarDados() → localStorage atualizado
```
