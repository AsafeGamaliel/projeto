# 03 – CSS (`Projeto/css/style.css`) linha a linha

O CSS define **a aparência**. Ele é formado por **regras**:

```css
seletor {
    propriedade: valor;
}
```
- **Seletor**: *quem* vai receber o estilo (`body`, `.classe`, `#id`, `button`).
- **Propriedade: valor**: *o que* muda (`color: red`).

### Tipos de seletor usados no projeto

| Seletor | Exemplo | Seleciona |
|---------|---------|-----------|
| Tag | `button` | Todos os `<button>` |
| Classe | `.opcao` | Elementos com `class="opcao"` |
| Classe composta | `.opcao.selecionada` | Elementos que têm **as duas** classes |
| Tag + classe | `body.tema-escuro` | O `<body>` que tem a classe `tema-escuro` |
| Descendente | `.opcao .emoji` | `.emoji` que está **dentro** de `.opcao` |
| Atributo | `input[type="text"]` | `<input>` com `type="text"` |
| Pseudo-classe | `button:hover` | Botão com o mouse em cima |
| Universal | `*` | Todos os elementos |

---

## 1. Variáveis de cores e temas

```css
body {
    --fundo: #f2f4f8;
    --cartao: #ffffff;
    --texto: #1f2933;
    --texto-suave: #52606d;
    --destaque: #3b5bdb;
    --destaque-texto: #ffffff;
    --borda: #cbd2d9;
    --vitoria: #2b8a3e;
    --empate: #b07d00;
    --derrota: #c92a2a;
}
```

### O que são variáveis CSS (custom properties)
- Começam com **dois hífens** `--`.
- Guardam um valor para ser reusado: `color: var(--texto);`.
- Aqui guardam **cores em hexadecimal**: `#RRGGBB` (vermelho, verde, azul, de `00` a `ff`). `#ffffff` = branco, `#000000` = preto.

| Variável | Uso |
|----------|-----|
| `--fundo` | Cor de fundo da página |
| `--cartao` | Fundo das "caixas" (telas, barra, botões) |
| `--texto` | Cor do texto principal |
| `--texto-suave` | Texto secundário (dicas, rodapé) |
| `--destaque` | Cor de destaque (botão principal, foco, seleção) |
| `--destaque-texto` | Cor do texto em cima da cor de destaque |
| `--borda` | Bordas |
| `--vitoria` / `--empate` / `--derrota` | Cores do resultado (verde / amarelo / vermelho) |

### Os outros temas

```css
body.tema-escuro {
    --fundo: #121417;
    --cartao: #1e2228;
    --texto: #e9ecef;
    ...
}

body.tema-contraste {
    --fundo: #000000;
    --cartao: #000000;
    --texto: #ffffff;
    --destaque: #ffff00;
    ...
}
```

**Esta é a ideia central dos temas:** o resto do CSS **nunca usa cores diretas**, sempre `var(--algo)`. Quando o JS coloca a classe `tema-escuro` no `<body>`, a regra `body.tema-escuro` **redefine as variáveis**, e todos os elementos mudam de cor de uma vez.

Por que `body.tema-escuro` vence `body`? Por **especificidade**: um seletor com tag + classe é mais específico que só a tag, então seus valores têm prioridade.

O tema **alto contraste** usa preto puro, branco puro e amarelo (`#ffff00`): é a combinação de maior contraste, pensada para pessoas com baixa visão.

> Por que as variáveis estão no `body` e não no `:root`? Porque a classe do tema é colocada no `body`. Assim, a regra padrão e as dos temas atuam no mesmo elemento.

---

## 2. Estrutura geral

```css
html {
    font-size: 16px;
}
```
Define o tamanho de fonte **base** da página. É ele que o JS altera para aumentar/diminuir a fonte (`document.documentElement.style.fontSize`).

### Unidade `rem` – o segredo do aumento de fonte
- `1rem` = o `font-size` do `<html>`.
- Com o `html` em 16px: `2rem` = 32px; `0.5rem` = 8px.
- Se o JS muda o `html` para 20px: `2rem` vira 40px, `0.5rem` vira 10px.

Como **todo o projeto usa `rem`** (fontes, espaçamentos, paddings), um único ajuste no `html` escala a página inteira proporcionalmente.

```css
* {
    box-sizing: border-box;
}
```
Aplica a **todos** os elementos. Muda a forma de calcular o tamanho:
- Padrão (`content-box`): `width: 100%` + `padding` + `border` → o elemento fica **maior** que 100% e "vaza".
- `border-box`: padding e borda ficam **dentro** da largura definida. `width: 100%` é realmente 100%.

```css
body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
    background-color: var(--fundo);
    color: var(--texto);
    line-height: 1.5;
    transition: background-color 0.3s, color 0.3s;
}
```
| Linha | Explicação |
|-------|------------|
| `margin: 0` | Remove a margem padrão de 8px que o navegador coloca no body |
| `font-family` | Lista de fontes: tenta Arial; se não tiver, Helvetica; senão, qualquer fonte sem serifa |
| `background-color: var(--fundo)` | Fundo vem da variável (muda com o tema) |
| `color: var(--texto)` | Cor do texto (todos os filhos herdam) |
| `line-height: 1.5` | Altura da linha = 1,5× o tamanho da fonte (melhora a leitura) |
| `transition` | Quando a cor muda (troca de tema), a mudança é **animada** em 0,3 segundos |

> Repare que existem **duas** regras `body`. O CSS junta as duas: a primeira define variáveis, a segunda usa. Separamos só por organização.

```css
h1 {
    text-align: center;
    font-size: 2rem;
    margin: 0.5rem 0 1.5rem;
}
```
- `text-align: center`: centraliza o texto.
- `margin: 0.5rem 0 1.5rem`: com **3 valores** é *cima, laterais, baixo*. Ou seja: 0.5rem em cima, 0 nos lados, 1.5rem embaixo.

```css
h2 {
    font-size: 1.3rem;
    margin: 1rem 0;
}
```
`margin` com **2 valores**: *vertical, horizontal* → 1rem em cima e embaixo, 0 nos lados.

```css
.container {
    max-width: 640px;
    margin: 0 auto;
    padding: 1rem;
}
```
- `max-width: 640px`: a largura nunca passa de 640px (em telas grandes não fica esticado). Em telas menores, ocupa o que tiver.
- `margin: 0 auto`: 0 em cima/baixo, **`auto` nos lados** → o navegador divide o espaço sobrando igualmente → **centraliza horizontalmente**.
- `padding: 1rem`: espaço interno.

> **Margin × Padding:** *margin* é o espaço **fora** da borda (afasta de outros elementos); *padding* é o espaço **dentro** da borda (afasta o conteúdo da borda).

```css
.tela {
    background-color: var(--cartao);
    border: 1px solid var(--borda);
    border-radius: 12px;
    padding: 1.5rem;
}
```
Visual de "cartão" das duas telas.
- `border: 1px solid var(--borda)`: espessura, estilo (`solid` = linha contínua), cor.
- `border-radius: 12px`: cantos arredondados.

```css
.escondido {
    display: none;
}
```
**Classe usada pelo JS para trocar de tela.** `display: none` remove o elemento da tela por completo (não ocupa espaço, e o leitor de tela também ignora). O JS faz `classList.add("escondido")` para esconder e `classList.remove("escondido")` para mostrar.

---

## 3. Barra de acessibilidade

```css
.barra-acessibilidade {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--borda);
    background-color: var(--cartao);
}
```

### Flexbox (`display: flex`)
Transforma o elemento em um **contêiner flexível**: seus filhos ficam **lado a lado** (em linha) e podemos alinhá-los facilmente.

| Propriedade | Efeito aqui |
|-------------|-------------|
| `display: flex` | Os 3 botões ficam em linha |
| `justify-content: flex-end` | Empurra os botões para a **direita** (fim do eixo) |
| `gap: 0.5rem` | Espaço entre os botões |
| `padding: 0.75rem 1rem` | 0.75rem em cima/baixo, 1rem nos lados |
| `border-bottom` | Linha só embaixo, separando a barra do conteúdo |

---

## 4. Botões

```css
button {
    font-size: 1rem;
    font-family: inherit;
    padding: 0.5rem 1rem;
    border: 2px solid var(--borda);
    border-radius: 8px;
    background-color: var(--cartao);
    color: var(--texto);
    cursor: pointer;
}
```
Estilo base de **todos** os botões.
- `font-size: 1rem`: botões não herdam fonte normalmente; com `rem`, eles também crescem com o A+.
- `font-family: inherit`: usa a mesma fonte do pai (botões por padrão usam a fonte do sistema).
- `cursor: pointer`: cursor de "mãozinha" ao passar o mouse.

```css
button:hover {
    border-color: var(--destaque);
}
```
`:hover` = quando o **mouse está em cima**. A borda fica com a cor de destaque, dando feedback visual.

```css
button:focus-visible,
input:focus-visible {
    outline: 3px solid var(--destaque);
    outline-offset: 2px;
}
```
**Acessibilidade de teclado.** Quem não usa mouse navega com **Tab**. `:focus-visible` mostra um contorno grosso no elemento que tem o foco *quando se navega pelo teclado* (não aparece ao clicar com o mouse).
- A vírgula aplica a mesma regra a dois seletores.
- `outline`: contorno fora da borda (não muda o tamanho do elemento).
- `outline-offset: 2px`: afasta o contorno 2px do elemento.

```css
.btn-principal {
    display: block;
    width: 100%;
    margin-top: 1rem;
    padding: 0.75rem;
    font-size: 1.15rem;
    font-weight: bold;
    background-color: var(--destaque);
    color: var(--destaque-texto);
    border-color: var(--destaque);
}
```
Botões "Entrar" e "Jogar!".
- `display: block` + `width: 100%`: ocupa a largura inteira.
- Fundo na cor de destaque com texto em `--destaque-texto` (contraste garantido em cada tema).

> `.btn-principal` vence `button` porque **classe é mais específica que tag**. Por isso o fundo azul sobrescreve o fundo do cartão.

```css
.btn-principal:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
```
Quando o botão tem o atributo `disabled` (o "Jogar!" antes de escolher):
- `opacity: 0.5`: fica 50% transparente (aparência "apagada").
- `cursor: not-allowed`: cursor de "proibido".

---

## 5. Formulário de nome

```css
label {
    display: block;
    font-weight: bold;
    margin-bottom: 0.25rem;
}
```
`<label>` por padrão é "em linha". `display: block` faz ele ocupar sua própria linha, ficando **acima** do campo.

```css
input[type="text"] {
    width: 100%;
    font-size: 1rem;
    padding: 0.6rem;
    border: 2px solid var(--borda);
    border-radius: 8px;
    background-color: var(--fundo);
    color: var(--texto);
}
```
Seletor de **atributo**: só inputs de texto. Ocupa a largura inteira e segue as cores do tema.

```css
input.invalido {
    border-color: var(--derrota);
}
```
O JS adiciona a classe `invalido` quando o nome não passa na regex → a borda fica **vermelha**. Remove a classe quando o nome é válido.

```css
.dica {
    font-size: 0.85rem;
    color: var(--texto-suave);
    margin: 0.25rem 0;
}
```
Texto de dica menor (85% do base) e com cor mais suave.

```css
.erro {
    color: var(--derrota);
    font-weight: bold;
    min-height: 1.5rem;
    margin: 0.25rem 0;
}
```
Mensagem de erro em vermelho e negrito.
- `min-height: 1.5rem`: reserva o espaço de uma linha **mesmo vazio**. Assim, quando o erro aparece, o botão não "pula" para baixo (evita o layout se mexer).

---

## 6. Tela do jogo

```css
.info-jogador {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: 1.1rem;
}
```
- `justify-content: space-between`: o primeiro item ("Jogador") vai para a **esquerda**, o último ("Pontuação") para a **direita**.
- `flex-wrap: wrap`: se não couber na largura (fonte grande ou celular), os itens **quebram para a linha de baixo** em vez de espremer.

```css
.info-jogador p {
    margin: 0;
}
```
Seletor descendente: só os `<p>` dentro de `.info-jogador`. Remove a margem padrão dos parágrafos para alinhar melhor.

```css
.estatisticas {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
    color: var(--texto-suave);
    font-size: 0.95rem;
}
```
Mesma lógica: Vitórias / Empates / Derrotas espalhados na linha.

```css
.opcoes {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
}
```

### Grid (`display: grid`)
Organiza os filhos em **linhas e colunas**.
- `grid-template-columns: repeat(3, 1fr)`: cria **3 colunas**, cada uma com `1fr`.
- `fr` = *fração* do espaço livre. `1fr 1fr 1fr` → três colunas **iguais**.
- Resultado: os 3 botões ficam do mesmo tamanho, lado a lado.

> **Flex × Grid:** Flex é para uma direção (uma linha de itens). Grid é para estruturas em colunas/linhas com tamanhos controlados. Usamos grid aqui para garantir três botões exatamente iguais.

```css
.opcao {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem 0.5rem;
    font-weight: bold;
}
```
Dentro de cada botão de jogada:
- `flex-direction: column`: os filhos ficam **um embaixo do outro** (emoji em cima, texto embaixo).
- `align-items: center`: centraliza horizontalmente (no eixo cruzado).

```css
.opcao .emoji {
    font-size: 2.5rem;
}
```
Emoji grande (2,5× a fonte base).

```css
.opcao.selecionada {
    border-color: var(--destaque);
    border-width: 3px;
    background-color: var(--fundo);
}
```
**Sem espaço** entre `.opcao` e `.selecionada` = elemento com as **duas classes**. O JS adiciona `selecionada` no botão clicado: borda mais grossa na cor de destaque e fundo diferente.

```css
.resultado {
    margin-top: 1.5rem;
    text-align: center;
}

.texto-resultado {
    font-size: 1.6rem;
    font-weight: bold;
    margin: 0.5rem 0;
}

.texto-resultado.vitoria { color: var(--vitoria); }
.texto-resultado.empate  { color: var(--empate); }
.texto-resultado.derrota { color: var(--derrota); }
```
A mensagem de resultado é grande e em negrito. O JS faz `textoResultado.className = "texto-resultado " + resultado`, resultando em por exemplo `class="texto-resultado vitoria"` → a regra `.texto-resultado.vitoria` pinta de **verde**. Empate = amarelo, derrota = vermelho.

```css
.acoes-secundarias {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: 1.5rem;
}
```
"Zerar pontuação" à esquerda, "Trocar jogador" à direita.

```css
.rodape {
    text-align: center;
    font-size: 0.85rem;
    color: var(--texto-suave);
    padding: 1rem;
}
```
Rodapé centralizado, pequeno e discreto.

---

## 7. Responsividade (celular)

```css
@media (max-width: 480px) {
    .opcao .emoji {
        font-size: 2rem;
    }

    .acoes-secundarias {
        flex-direction: column;
    }
}
```
### Media query
`@media (max-width: 480px)` = "aplique as regras de dentro **só se a tela tiver até 480px de largura**" (celulares).
- O emoji diminui de 2.5rem para 2rem para caber.
- Os botões "Zerar" e "Trocar" passam a ficar **um embaixo do outro** (`flex-direction: column`).

Isso é **design responsivo**: a mesma página se adapta a telas diferentes.

---

## 8. Conceitos de CSS para revisar

| Conceito | Resumo em uma frase |
|----------|---------------------|
| Cascata | Quando duas regras conflitam, vence a mais específica; empatando, vence a que vem depois |
| Especificidade | id > classe/atributo/pseudo-classe > tag |
| Herança | `color`, `font-family`, `line-height` passam do pai para os filhos |
| Variáveis CSS | `--nome: valor;` e `var(--nome)` |
| `rem` | Relativo à fonte do `<html>` |
| Box model | conteúdo + padding + border + margin |
| `box-sizing: border-box` | padding e borda ficam dentro da largura |
| Flexbox | Alinha itens em uma direção |
| Grid | Organiza em colunas/linhas |
| Media query | Regras condicionais ao tamanho da tela |
| `:hover`, `:focus-visible`, `:disabled` | Estados do elemento |
