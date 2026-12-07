# 02 – HTML (`Projeto/index.html`) linha a linha

O HTML define **a estrutura** da página. Ele não tem lógica nem cor. Só diz o que existe.

---

## 1. Cabeçalho do documento

```html
<!DOCTYPE html>
```
Diz ao navegador que o documento é **HTML5**. Sem isso, o navegador entra em "modo de compatibilidade" (*quirks mode*) e pode desenhar a página de forma diferente.

```html
<html lang="pt-BR">
```
Elemento raiz: tudo fica dentro dele. `lang="pt-BR"` informa o idioma. Isso é **acessibilidade**: o leitor de tela usa a pronúncia em português, e o navegador não oferece traduzir a página.

```html
<head>
```
Parte "invisível": informações sobre a página (metadados), não conteúdo.

```html
<meta charset="UTF-8">
```
Define a codificação de caracteres. O **UTF-8** permite acentos (ç, ã, é) e emojis (✊ ✋ ✌️). Sem ele, "Pontuação" poderia aparecer como "PontuaÃ§Ã£o".

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
Faz a página funcionar bem no **celular**.
- `width=device-width`: a largura da página é a largura real da tela do aparelho.
- `initial-scale=1.0`: começa sem zoom.
Sem essa linha, o celular mostraria a página "encolhida" como se fosse um monitor de computador.

```html
<title>Pedra, Papel e Tesoura</title>
```
Texto que aparece na **aba** do navegador.

```html
<link rel="stylesheet" href="css/style.css">
```
Carrega o arquivo CSS. `rel="stylesheet"` diz que é uma folha de estilo; `href` é o caminho (relativo à pasta do `index.html`).

```html
</head>
<body>
```
Fecha o `head` e abre o `body`: tudo que aparece na tela fica aqui.

---

## 2. Barra de acessibilidade

```html
<header class="barra-acessibilidade" aria-label="Opções de acessibilidade">
```
- `<header>` é uma tag **semântica**: indica uma área de cabeçalho. Tags semânticas (`header`, `main`, `section`, `footer`) dizem o *significado* de cada parte, o que ajuda leitores de tela e buscadores.
- `class="barra-acessibilidade"`: nome usado pelo CSS para estilizar.
- `aria-label`: dá um nome falado para a área. O leitor de tela anuncia "Opções de acessibilidade".

```html
<button type="button" id="btnDiminuirFonte" aria-label="Diminuir tamanho da fonte">A-</button>
<button type="button" id="btnAumentarFonte" aria-label="Aumentar tamanho da fonte">A+</button>
```
- `type="button"`: botão comum. (O padrão de um `<button>` dentro de um formulário é `submit`, que enviaria o formulário. Aqui deixamos explícito.)
- `id`: identificador **único**. O JavaScript encontra o botão com `document.getElementById("btnDiminuirFonte")`.
- `aria-label`: o texto visível "A-" não diz nada para quem usa leitor de tela. O `aria-label` faz ele ler "Diminuir tamanho da fonte".

```html
<button type="button" id="btnTema" aria-label="Alternar tema">Tema: Claro</button>
```
Botão que alterna o tema. O texto "Tema: Claro" é **trocado pelo JS** sempre que o tema muda (função `aplicarTema()`).

```html
</header>
```

---

## 3. Conteúdo principal

```html
<main class="container">
    <h1>Pedra, Papel e Tesoura</h1>
```
- `<main>`: conteúdo principal da página (deve haver só um).
- `class="container"`: o CSS limita a largura e centraliza.
- `<h1>`: título principal. Deve haver um único `h1` por página; os subtítulos usam `h2`.

---

## 4. Tela 1 – Identificação do jogador (Requisito 1)

```html
<section id="telaIdentificacao" class="tela">
    <h2>Identifique-se</h2>
```
- `<section>`: uma seção temática da página.
- `id="telaIdentificacao"`: o JS usa para mostrar/esconder essa tela.
- `class="tela"`: estilo de "cartão" (fundo, borda, cantos arredondados).

```html
<form id="formNome" novalidate>
```
- `<form>`: formulário. Vantagem: o usuário pode apertar **Enter** no campo para enviar. O JS escuta o evento `submit` do formulário.
- `novalidate`: desliga a validação automática do navegador (aqueles balões nativos). Queremos fazer a validação **nós mesmos, com expressão regular**, como pede o PDF.

```html
<label for="inputNome">Nome ou apelido:</label>
```
O `<label>` é o rótulo do campo. O atributo `for="inputNome"` liga o rótulo ao campo que tem `id="inputNome"`. Efeitos:
1. Clicar no texto do rótulo coloca o cursor no campo.
2. O leitor de tela lê "Nome ou apelido" ao entrar no campo.

```html
<input type="text" id="inputNome" maxlength="20" autocomplete="off"
       placeholder="Ex.: Vinicius" aria-describedby="erroNome dicaNome">
```
| Atributo | Função |
|----------|--------|
| `type="text"` | Campo de texto comum |
| `id="inputNome"` | Para o JS ler o valor (`inputNome.value`) e para o `label` |
| `maxlength="20"` | Impede digitar mais de 20 caracteres (casa com o limite da regex) |
| `autocomplete="off"` | O navegador não sugere textos digitados antes |
| `placeholder` | Texto cinza de exemplo que some ao digitar |
| `aria-describedby` | Liga o campo aos parágrafos `#erroNome` e `#dicaNome`; o leitor de tela lê a dica e o erro junto com o campo |

```html
<p id="dicaNome" class="dica">De 3 a 20 caracteres: letras, números, espaço, _ ou -. Deve começar com uma letra.</p>
```
Explica a regra do nome **antes** do usuário errar (boa prática de usabilidade). A classe `dica` deixa o texto menor e mais claro.

```html
<p id="erroNome" class="erro" role="alert"></p>
```
- Começa **vazio**. O JS coloca a mensagem de erro aqui quando o nome é inválido.
- `role="alert"`: quando o texto muda, o leitor de tela **anuncia imediatamente** a mensagem.

```html
<button type="submit" class="btn-principal">Entrar</button>
</form>
</section>
```
`type="submit"`: clicar nele (ou apertar Enter no campo) dispara o evento `submit` do formulário, que chama `entrarNoJogo()`.

---

## 5. Tela 2 – Jogo (Requisitos 1, 2 e 3)

```html
<section id="telaJogo" class="tela escondido">
```
Note as **duas classes**: `tela` e `escondido`. A tela do jogo **começa escondida**. O JS remove a classe `escondido` quando o jogador entra.

### 5.1 Nome e pontuação

```html
<div class="info-jogador">
    <p>Jogador: <strong id="nomeJogador"></strong></p>
    <p>Pontuação: <strong id="pontuacao">0</strong></p>
</div>
```
- `<div>`: caixa genérica, sem significado; serve para agrupar e estilizar.
- `<strong>`: texto em destaque (negrito, com importância semântica).
- `#nomeJogador` começa vazio: o JS escreve o nome aqui. **É isso que cumpre "exibir o nome do jogador durante a partida".**
- `#pontuacao` começa com 0 e é atualizado pelo JS.

### 5.2 Estatísticas

```html
<div class="estatisticas">
    <span>Vitórias: <strong id="qtdVitorias">0</strong></span>
    <span>Empates: <strong id="qtdEmpates">0</strong></span>
    <span>Derrotas: <strong id="qtdDerrotas">0</strong></span>
</div>
```
`<span>` é como uma `div`, mas **em linha** (não quebra linha). Cada `<strong>` com id recebe a contagem vinda do JS.

### 5.3 Botões de jogada (interface para realizar as jogadas)

```html
<h2>Escolha sua jogada</h2>
<div class="opcoes" role="group" aria-label="Opções de jogada">
```
- `role="group"` + `aria-label`: diz ao leitor de tela que os três botões formam um grupo chamado "Opções de jogada".

```html
<button type="button" class="opcao" data-jogada="pedra" aria-pressed="false">
    <span class="emoji" aria-hidden="true">✊</span> Pedra
</button>
```
Este é o ponto mais importante do HTML para explicar:

| Parte | Função |
|-------|--------|
| `class="opcao"` | Todos os 3 botões têm essa classe. O JS pega todos de uma vez com `document.querySelectorAll(".opcao")` |
| `data-jogada="pedra"` | **Atributo de dados personalizado.** Qualquer atributo começando com `data-` é nosso, para guardar informação. No JS lemos com `botao.dataset.jogada` → `"pedra"` |
| `aria-pressed="false"` | Diz ao leitor de tela se o botão está "pressionado" (selecionado). O JS troca para `"true"` no botão escolhido |
| `aria-hidden="true"` no emoji | O leitor de tela **ignora** o emoji (senão leria "punho levantado Pedra"). Ele lê só "Pedra" |

Os botões de papel e tesoura são iguais, mudando só `data-jogada` e o emoji.

> **Por que `data-jogada` e não ler o texto do botão?** Porque o texto é para humanos e pode mudar (traduzir, colocar emoji). O `data-` é um valor técnico fixo, separado da aparência.

### 5.4 Botão Jogar

```html
<button type="button" id="btnJogar" class="btn-principal" disabled>Jogar!</button>
```
- `disabled`: o botão **começa desativado** (não dá para clicar). Só fica ativo depois que o jogador escolhe uma opção. O JS faz `btnJogar.disabled = false`.
- Isso cumpre o requisito "**botão para jogar**".

### 5.5 Área de resultado

```html
<div id="areaResultado" class="resultado" aria-live="polite">
    <p id="textoJogadas">Escolha uma opção e clique em "Jogar!"</p>
    <p id="textoResultado" class="texto-resultado"></p>
</div>
```
- `aria-live="polite"`: região "viva". Quando o conteúdo muda, o leitor de tela lê a novidade **assim que terminar o que está falando** (*polite* = educado, não interrompe; diferente de `role="alert"`, que interrompe).
- `#textoJogadas`: mostra "Vinicius: ✊ pedra × Computador: ✌️ tesoura".
- `#textoResultado`: mostra "Você venceu! +3 pontos". O JS adiciona a classe `vitoria`, `empate` ou `derrota` para mudar a cor. Isso cumpre "**indicação de vitória, derrota ou empate**".

### 5.6 Ações secundárias

```html
<div class="acoes-secundarias">
    <button type="button" id="btnZerar">Zerar pontuação</button>
    <button type="button" id="btnTrocarJogador">Trocar jogador</button>
</div>
</section>
</main>
```
Botões extras: zerar a pontuação mantendo o jogador, ou apagar tudo e voltar à tela de nome.

---

## 6. Rodapé e script

```html
<footer class="rodape">
    <p>Projeto Prático – ARQPGW2 – IFSP Câmpus Araraquara</p>
</footer>
```
`<footer>`: rodapé semântico.

```html
<script src="js/script.js"></script>
</body>
</html>
```
Carrega o JavaScript **por último**, depois que todo o HTML acima já existe. Assim, quando o script roda `document.getElementById("btnJogar")`, o botão já foi criado.

---

## 7. Resumo: atributos de acessibilidade usados

| Atributo | Onde | Para quê |
|----------|------|----------|
| `lang="pt-BR"` | `<html>` | Pronúncia correta no leitor de tela |
| `aria-label` | barra, botões A-/A+/tema, grupo de opções | Nome falado para elementos sem texto claro |
| `<label for>` | campo de nome | Liga rótulo ao campo |
| `aria-describedby` | campo de nome | Lê dica e erro junto com o campo |
| `role="alert"` | mensagem de erro | Anuncia o erro na hora |
| `aria-pressed` | botões de jogada | Informa qual está selecionado |
| `aria-hidden="true"` | emojis | Esconde decoração do leitor de tela |
| `aria-live="polite"` | resultado | Lê o resultado de cada rodada |

## 8. Resumo: todos os `id` e quem usa

| id | Elemento | Usado no JS por |
|----|----------|-----------------|
| `btnDiminuirFonte` | botão A- | `diminuirFonte` |
| `btnAumentarFonte` | botão A+ | `aumentarFonte` |
| `btnTema` | botão tema | `alternarTema`, `aplicarTema` |
| `telaIdentificacao` | section | `mostrarTelaJogo`, `mostrarTelaIdentificacao` |
| `formNome` | form | `entrarNoJogo` (evento submit) |
| `inputNome` | input | `entrarNoJogo`, `mostrarTelaIdentificacao` |
| `erroNome` | p | `entrarNoJogo` |
| `telaJogo` | section | `mostrarTelaJogo`, `mostrarTelaIdentificacao` |
| `nomeJogador` | strong | `atualizarPlacar` |
| `pontuacao` | strong | `atualizarPlacar` |
| `qtdVitorias` / `qtdEmpates` / `qtdDerrotas` | strong | `atualizarPlacar` |
| `btnJogar` | button | `jogar`, `selecionarJogada`, `limparResultado` |
| `textoJogadas` / `textoResultado` | p | `mostrarResultado`, `limparResultado` |
| `btnZerar` | button | `zerarPontuacao` |
| `btnTrocarJogador` | button | `trocarJogador` |

`areaResultado` tem id, mas não é usado pelo JS (serve só para identificar a área).
