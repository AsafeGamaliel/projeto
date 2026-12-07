# 10 – JavaScript: Inicialização e Eventos

O final do `script.js` é onde **tudo começa a funcionar**.

---

## 1. O que é um evento

Um **evento** é algo que acontece na página: um clique, uma tecla, o envio de um formulário. O JavaScript pode **escutar** um evento e executar uma função quando ele acontece.

```js
elemento.addEventListener("tipoDoEvento", funcaoQueVaiRodar);
```
- `addEventListener` = "adicionar um ouvinte de evento".
- 1º argumento: o **tipo** do evento (`"click"`, `"submit"`…).
- 2º argumento: a **função** a executar (chamada de **callback** ou *handler*).

### Atenção: sem parênteses!
```js
btnJogar.addEventListener("click", jogar);    // ✅ CERTO: passa a função
btnJogar.addEventListener("click", jogar());  // ❌ ERRADO: executa jogar() agora
```
- `jogar` (sem parênteses) é a **própria função**, entregue para o navegador chamar **depois**, quando houver clique.
- `jogar()` (com parênteses) **executa imediatamente** e passaria o resultado (`undefined`) como ouvinte.

Quando o navegador chama a função, ele passa automaticamente um objeto **evento** como argumento. Por isso `entrarNoJogo(evento)` e `selecionarJogada(evento)` recebem `evento`; as outras funções simplesmente ignoram esse argumento.

---

## 2. A função `iniciar()`

```js
function iniciar() {
    formNome.addEventListener("submit", entrarNoJogo);
```
Quando o formulário for **enviado** (botão "Entrar" ou Enter no campo) → `entrarNoJogo`.

> **Por que `submit` no form e não `click` no botão?** O `submit` captura **as duas formas** de enviar: clique no botão e Enter no teclado. Com `click`, o Enter não funcionaria.

```js
    botoesOpcao.forEach(function (botao) {
        botao.addEventListener("click", selecionarJogada);
    });
```
Percorre os 3 botões de jogada e coloca o **mesmo ouvinte** em cada um. A função `selecionarJogada` descobre qual foi clicado através de `evento.currentTarget` e `dataset.jogada`. Uma função só serve para os três botões.

```js
    btnJogar.addEventListener("click", jogar);
    btnZerar.addEventListener("click", zerarPontuacao);
    btnTrocarJogador.addEventListener("click", trocarJogador);
```
Botões do jogo.

```js
    btnAumentarFonte.addEventListener("click", aumentarFonte);
    btnDiminuirFonte.addEventListener("click", diminuirFonte);
    btnTema.addEventListener("click", alternarTema);
```
Botões de acessibilidade.

```js
    carregarPreferencias();
    carregarDados();
}
```
Depois de ligar os eventos:
1. `carregarPreferencias()` → aplica fonte e tema salvos.
2. `carregarDados()` → recupera nome e pontuação; se houver jogador, abre direto a tela do jogo.

---

## 3. A chamada final

```js
iniciar();
```
**A única linha do arquivo que é executada "sozinha"** (fora de funções, além das declarações). Todas as outras funções só rodam quando alguém as chama.

**Declarar** uma função (`function iniciar() {...}`) só a define. Ela só roda quando é **chamada** (`iniciar();`).

---

## 4. Tabela completa de eventos

| Elemento | Evento | Função chamada |
|----------|--------|----------------|
| `#formNome` | `submit` | `entrarNoJogo` |
| `.opcao` (×3) | `click` | `selecionarJogada` |
| `#btnJogar` | `click` | `jogar` |
| `#btnZerar` | `click` | `zerarPontuacao` |
| `#btnTrocarJogador` | `click` | `trocarJogador` |
| `#btnAumentarFonte` | `click` | `aumentarFonte` |
| `#btnDiminuirFonte` | `click` | `diminuirFonte` |
| `#btnTema` | `click` | `alternarTema` |

---

## 5. Ordem exata em que o arquivo é executado

Quando o navegador lê o `script.js` de cima para baixo:

1. **Cria as constantes** (`OPCOES`, `PONTOS`, `REGEX_NOME`...).
2. **Cria as variáveis de estado** (`pontuacao = 0`, `nomeJogador = ""`...).
3. **Busca os elementos** no HTML (`getElementById`...). Funciona porque o HTML já foi lido.
4. **Registra as funções** (declarações `function ...`). Nenhuma é executada ainda.
5. Chega em **`iniciar();`** → liga os eventos → carrega preferências → carrega dados.
6. O script "termina", mas os **ouvintes continuam ativos**. A partir daqui, tudo acontece em resposta às ações do usuário.

Esse modelo se chama **programação orientada a eventos**: o código fica "esperando" e reage quando algo acontece.

> **Curiosidade (hoisting):** em JS, funções declaradas com `function nome()` ficam disponíveis no arquivo todo, mesmo antes da linha em que foram escritas. Por isso `entrarNoJogo` pode chamar `salvarDados`, que está escrita mais abaixo. De qualquer forma, como `iniciar()` está no final, tudo já foi lido quando ela roda.

---

## 6. Por que usar uma função `iniciar()`?

Poderíamos escrever os `addEventListener` soltos no arquivo. Colocar tudo em `iniciar()`:
- **Organiza**: um único lugar mostra todas as "ligações" entre HTML e JS.
- **Documenta**: quem lê o código sabe por onde começar.
- Atende ao PDF: "utilizar funções JavaScript para organizar as funcionalidades".
