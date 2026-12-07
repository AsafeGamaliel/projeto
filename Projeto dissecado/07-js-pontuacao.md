# 07 – JavaScript: Pontuação (Requisito 3)

> **PDF:** "O sistema deverá contabilizar a pontuação acumulada: Vitória: 3 pontos; Empate: 1 ponto; Derrota: 0 ponto."

A tabela de pontos está na constante (ver [04](04-js-constantes-estado-elementos.md)):
```js
const PONTOS = { vitoria: 3, empate: 1, derrota: 0 };
```

---

## 1. `atualizarPontuacao(resultado)`

```js
function atualizarPontuacao(resultado) {
    pontuacao = pontuacao + PONTOS[resultado];
```
- `PONTOS[resultado]`: se `resultado` é `"vitoria"` → 3; `"empate"` → 1; `"derrota"` → 0.
- Soma ao valor atual e guarda de volta na variável. É isso que torna a pontuação **acumulada**: ela nunca recomeça entre rodadas.
- Poderia ser escrito `pontuacao += PONTOS[resultado];` (mesma coisa, forma curta).

Exemplo de partidas: vitória, empate, derrota, vitória
```
0 + 3 = 3
3 + 1 = 4
4 + 0 = 4
4 + 3 = 7   ← pontuação final
```

```js
    if (resultado === "vitoria") {
        estatisticas.vitorias++;
    } else if (resultado === "empate") {
        estatisticas.empates++;
    } else {
        estatisticas.derrotas++;
    }
```
Conta **quantas** vitórias, empates e derrotas ocorreram (extra, não exigido pelo PDF, mas ajuda a conferir a pontuação).
- `++` é o operador de **incremento**: soma 1. `x++` é o mesmo que `x = x + 1`.
- `estatisticas.vitorias` acessa a propriedade `vitorias` do objeto.
- `if / else if / else`: testa em ordem; o `else` final pega o caso que sobrou (derrota).

**Prova real:** `pontuacao` deve ser sempre igual a `vitorias × 3 + empates × 1`. Bom exemplo para mostrar ao professor.

```js
    atualizarPlacar();
}
```
Depois de mudar os números na memória, atualiza a **tela**.

> **Ideia importante:** mudar a variável `pontuacao` **não muda a tela sozinho**. A variável fica na memória; o texto na tela é outra coisa. Por isso sempre chamamos `atualizarPlacar()` depois de alterar o estado.

---

## 2. `atualizarPlacar()`

```js
function atualizarPlacar() {
    spanNomeJogador.textContent = nomeJogador;
    spanPontuacao.textContent = pontuacao;
    spanVitorias.textContent = estatisticas.vitorias;
    spanEmpates.textContent = estatisticas.empates;
    spanDerrotas.textContent = estatisticas.derrotas;
}
```
Copia **todos os valores do estado para a tela**. Cada linha escreve um valor dentro de um `<strong>` do HTML.
- O número é convertido automaticamente para texto ao ser atribuído ao `textContent`.
- Ela atualiza tudo de uma vez, mesmo o que não mudou. É mais simples e não tem custo perceptível.

É chamada em 3 situações:
1. `mostrarTelaJogo()` → ao entrar no jogo (mostra o nome e os pontos salvos).
2. `atualizarPontuacao()` → depois de cada rodada.
3. `zerarPontuacao()` → depois de zerar.

---

## 3. `zerarPontuacao()`

```js
function zerarPontuacao() {
    if (!confirm("Deseja realmente zerar a pontuação?")) {
        return;
    }
```
- `confirm("...")` abre uma caixa nativa do navegador com **OK** e **Cancelar**.
  - OK → retorna `true`
  - Cancelar → retorna `false`
- `!confirm(...)`: "se o usuário **não** confirmou" → `return` (sai sem fazer nada).
- Protege contra clique acidental.

```js
    pontuacao = 0;
    estatisticas = { vitorias: 0, empates: 0, derrotas: 0 };
```
Zera o estado. As estatísticas recebem um **objeto novo** com tudo zerado.
(Repare que `estatisticas` foi declarada com `let`; por isso pode receber um objeto novo.)

```js
    atualizarPlacar();
    limparResultado();
    salvarDados();
}
```
1. Mostra os zeros na tela.
2. Limpa a seleção e a mensagem da última rodada.
3. Salva os zeros no localStorage (senão, ao recarregar, a pontuação antiga voltaria).

O **nome é mantido**: é a diferença em relação a "Trocar jogador".

---

## 4. `trocarJogador()`

```js
function trocarJogador() {
    if (!confirm("Trocar de jogador? A pontuação atual será apagada.")) {
        return;
    }
```
Mesma confirmação.

```js
    nomeJogador = "";
    pontuacao = 0;
    estatisticas = { vitorias: 0, empates: 0, derrotas: 0 };
```
Zera **todo** o estado, inclusive o nome.

```js
    localStorage.removeItem(CHAVE_NOME);
    localStorage.removeItem(CHAVE_PONTUACAO);
    localStorage.removeItem(CHAVE_ESTATISTICAS);
```
`removeItem(chave)` **apaga** aquele item do localStorage. Assim, se a página for recarregada, não há jogador salvo e aparece a tela de identificação.
As preferências de fonte e tema **não são apagadas**: são do usuário do computador, não do jogador.

```js
    limparResultado();
    mostrarTelaIdentificacao();
}
```
Limpa a área do jogo e volta para a tela de nome.

---

## 5. `limparResultado()`

```js
function limparResultado() {
    jogadaEscolhida = null;
    btnJogar.disabled = true;
```
- Volta a "nenhuma jogada escolhida".
- Desabilita "Jogar!" de novo (precisa escolher antes).

```js
    botoesOpcao.forEach(function (b) {
        b.classList.remove("selecionada");
        b.setAttribute("aria-pressed", "false");
    });
```
Tira o destaque dos 3 botões.

```js
    textoJogadas.textContent = 'Escolha uma opção e clique em "Jogar!"';
    textoResultado.textContent = "";
    textoResultado.className = "texto-resultado";
}
```
- Volta o texto inicial. A string usa **aspas simples** por fora porque contém **aspas duplas** dentro (`"Jogar!"`).
- Apaga a mensagem de resultado.
- `className = "texto-resultado"` remove a classe de cor (`vitoria`/`empate`/`derrota`).

Existe como função separada porque é usada em **dois lugares** (`zerarPontuacao` e `trocarJogador`). Evita repetir código (princípio **DRY** – *Don't Repeat Yourself*).

---

## 6. Resumo: zerar × trocar

| | Zerar pontuação | Trocar jogador |
|---|---|---|
| Pede confirmação | Sim | Sim |
| Zera pontos e estatísticas | Sim | Sim |
| Mantém o nome | **Sim** | Não |
| localStorage | Salva zeros | **Remove** os itens |
| Tela final | Continua no jogo | Volta à identificação |
