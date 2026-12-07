# 09 – JavaScript: Acessibilidade (Requisito 5)

> **PDF:** "Aumentar e diminuir o tamanho da fonte; Alternar entre tema claro e escuro ou alto contraste."

O projeto faz as duas coisas: fonte ajustável **e** três temas (claro, escuro e alto contraste). As preferências também ficam salvas no localStorage.

---

## PARTE A – Tamanho da fonte

### Como funciona (a ideia)
1. Todo o CSS usa a unidade **`rem`** (ver [03](03-css.md)).
2. `1rem` = tamanho da fonte do elemento `<html>`.
3. O JS muda **só** a fonte do `<html>`.
4. Tudo que está em `rem` (textos, botões, espaçamentos) cresce ou diminui **proporcionalmente**.

### `aplicarFonte()`

```js
function aplicarFonte() {
    document.documentElement.style.fontSize = tamanhoFonte + "px";
    localStorage.setItem(CHAVE_FONTE, tamanhoFonte);
}
```
- `document.documentElement` = o elemento **`<html>`** (a raiz do documento).
  (Cuidado: `document.body` seria o `<body>`; o `rem` depende do `<html>`.)
- `.style.fontSize`: altera o CSS **inline** do elemento. Equivale a escrever `<html style="font-size: 18px">`. Estilo inline tem prioridade sobre o `html { font-size: 16px; }` do arquivo CSS.
- `tamanhoFonte + "px"`: número + texto = texto. `18 + "px"` → `"18px"`. O CSS **exige a unidade**; só `18` não funcionaria.
- A segunda linha salva a preferência.

### `aumentarFonte()` e `diminuirFonte()`

```js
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
```
- Mudam o estado em **passos de 2px**.
- O `if` impede passar dos limites:
  - mínimo **12px** (abaixo disso fica ilegível)
  - máximo **26px** (acima disso o layout começa a quebrar)
- Só chamam `aplicarFonte()` se realmente mudou algo.

Valores possíveis, partindo de 16: **12 – 14 – 16 – 18 – 20 – 22 – 24 – 26**.

Exemplo: clicando A+ duas vezes → 16 → 18 → 20. O `h1` (2rem) passa de 32px para 40px; o padding do botão principal (0.75rem) passa de 12px para 15px.

---

## PARTE B – Temas

### Como funciona (a ideia)
1. No CSS, todas as cores são **variáveis** (`var(--fundo)`, `var(--texto)`...).
2. O CSS tem três conjuntos de valores para essas variáveis:
   - `body` → tema claro (padrão)
   - `body.tema-escuro` → tema escuro
   - `body.tema-contraste` → alto contraste
3. O JS só **troca a classe do `<body>`**. As variáveis mudam e a página toda muda de cor.

| `temaAtual` | Classe no `<body>` | Texto do botão |
|-------------|--------------------|----------------|
| `"claro"` | *(nenhuma)* | Tema: Claro |
| `"escuro"` | `tema-escuro` | Tema: Escuro |
| `"contraste"` | `tema-contraste` | Tema: Alto contraste |

### `aplicarTema()`

```js
function aplicarTema() {
    document.body.classList.remove("tema-escuro", "tema-contraste");
```
Primeiro **remove as duas classes de tema** (o `remove` aceita várias de uma vez). Assim começamos "limpos", no tema claro. Sem isso, ao ir de escuro para contraste, o body ficaria com as duas classes ao mesmo tempo.

```js
    if (temaAtual === "escuro") {
        document.body.classList.add("tema-escuro");
    } else if (temaAtual === "contraste") {
        document.body.classList.add("tema-contraste");
    }
```
Adiciona a classe do tema atual. Para `"claro"`, não entra em nenhum `if` e fica sem classe, que é o padrão.

```js
    btnTema.textContent = "Tema: " + NOMES_TEMAS[temaAtual];
```
Atualiza o texto do botão, ex.: `"Tema: " + NOMES_TEMAS["escuro"]` → `"Tema: Escuro"`. O usuário sempre sabe em que tema está.

```js
    localStorage.setItem(CHAVE_TEMA, temaAtual);
}
```
Salva a preferência.

### `alternarTema()`

```js
function alternarTema() {
    const posicao = TEMAS.indexOf(temaAtual);
    temaAtual = TEMAS[(posicao + 1) % TEMAS.length];
    aplicarTema();
}
```
Passa para o **próximo** tema da lista, voltando ao primeiro depois do último.

- `TEMAS.indexOf(temaAtual)`: devolve a **posição** do tema atual no array. `TEMAS = ["claro", "escuro", "contraste"]`, então `indexOf("escuro")` → `1`.
- `posicao + 1`: a próxima posição.
- `% TEMAS.length`: o **operador resto** (módulo). Faz a lista ser **circular**:

| Atual | posição | +1 | % 3 | Próximo |
|-------|---------|----|-----|---------|
| claro | 0 | 1 | 1 | escuro |
| escuro | 1 | 2 | 2 | contraste |
| contraste | 2 | 3 | **0** | claro |

`3 % 3 = 0` (3 dividido por 3 dá resto 0) → volta ao começo. Sem o `%`, chegaríamos em `TEMAS[3]`, que é `undefined`.

---

## PARTE C – Carregar preferências salvas

```js
function carregarPreferencias() {
    const fonteSalva = parseInt(localStorage.getItem(CHAVE_FONTE));
```
Lê a fonte salva e converte para número. Se não houver nada, `getItem` retorna `null`, e `parseInt(null)` → `NaN`.

```js
    if (fonteSalva >= FONTE_MIN && fonteSalva <= FONTE_MAX) {
        tamanhoFonte = fonteSalva;
    }
```
Só aceita se estiver **entre os limites**. Qualquer comparação com `NaN` dá `false`, então se não havia nada salvo (ou o valor era inválido), a fonte continua no padrão de 16. Uma checagem só cobre "não existe" **e** "valor absurdo".

```js
    const temaSalvo = localStorage.getItem(CHAVE_TEMA);
    if (TEMAS.includes(temaSalvo)) {
        temaAtual = temaSalvo;
    }
```
`includes` verifica se o valor **está na lista** de temas válidos. Se for `null` ou algo inventado, ignora e fica no "claro".

```js
    aplicarFonte();
    aplicarTema();
}
```
Aplica as duas preferências na página (seja o valor salvo, seja o padrão).

---

## PARTE D – Outros recursos de acessibilidade do projeto

Além do que o PDF pede, o projeto tem recursos no HTML/CSS (detalhes em [02](02-html.md) e [03](03-css.md)):

| Recurso | Benefício |
|---------|-----------|
| `lang="pt-BR"` | Leitor de tela usa pronúncia em português |
| `aria-label` nos botões A-, A+ e tema | Leitor de tela diz "Aumentar tamanho da fonte" em vez de "A mais" |
| `<label for>` no campo de nome | O rótulo é lido junto com o campo |
| `role="alert"` no erro | Erro é anunciado imediatamente |
| `aria-pressed` nos botões de jogada | Informa qual opção está selecionada |
| `aria-hidden` nos emojis | Emojis decorativos não são lidos |
| `aria-live="polite"` no resultado | Resultado de cada rodada é lido automaticamente |
| `:focus-visible` com contorno grosso | Quem usa teclado vê onde está o foco |
| Tudo é `<button>` de verdade | Funciona com **Tab** + **Enter/Espaço**, sem mouse |
| Tema de alto contraste | Preto/branco/amarelo para baixa visão |
| Cores do resultado + texto | Não depende **só** da cor (daltônicos leem "Você venceu!") |
