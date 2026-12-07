# 05 – JavaScript: Identificação do Jogador e Expressão Regular (Requisito 1)

> **PDF:** "Antes de iniciar o jogo, o usuário deverá informar seu nome ou apelido. Validar o nome utilizando expressões regulares; Exibir o nome do jogador durante a partida."

---

## 1. A expressão regular

```js
const REGEX_NOME = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9 _-]{2,19}$/;
```

### O que é uma expressão regular (regex)
É um **padrão de texto**. Serve para verificar se um texto "tem o formato certo". Em JS, escreve-se entre barras: `/padrão/`.

### Dissecando peça por peça

```
/  ^  [A-Za-zÀ-ÿ]  [A-Za-zÀ-ÿ0-9 _-]  {2,19}  $  /
   │       │               │            │     │
   │       │               │            │     └─ fim do texto
   │       │               │            └─ repete o grupo anterior de 2 a 19 vezes
   │       │               └─ letras, números, espaço, _ ou -
   │       └─ exatamente 1 letra (o primeiro caractere)
   └─ início do texto
```

| Peça | Significado |
|------|-------------|
| `/ ... /` | Delimitadores da regex em JavaScript |
| `^` | **Âncora de início**: o padrão precisa começar no 1º caractere |
| `[ ... ]` | **Classe de caracteres**: aceita **um** caractere dentre os listados |
| `A-Z` | Intervalo: qualquer letra maiúscula de A a Z |
| `a-z` | Qualquer letra minúscula |
| `À-ÿ` | Intervalo Unicode que contém letras acentuadas (á, é, ç, ã, õ, ü…) |
| `0-9` | Qualquer dígito |
| ` ` (espaço) | O caractere espaço |
| `_` | Underline |
| `-` | Hífen. **Fica no final** da lista para ser lido como caractere literal (no meio, seria interpretado como intervalo) |
| `{2,19}` | **Quantificador**: o item anterior deve aparecer **no mínimo 2 e no máximo 19 vezes** |
| `$` | **Âncora de fim**: depois disso não pode haver mais nada |

### A conta do tamanho
- 1 caractere da primeira classe (a letra inicial)
- \+ de 2 a 19 da segunda classe
- **= de 3 a 20 caracteres no total**

### Por que `^` e `$` são essenciais
Sem eles, a regex procura o padrão **em qualquer parte** do texto.
- Sem âncoras, `"@@@Ana"` passaria, porque "Ana" está ali dentro.
- Com `^...$`, o texto **inteiro**, do início ao fim, precisa obedecer ao padrão.

### Tabela de testes (testado no Node.js)

| Nome digitado | Resultado | Por quê |
|---------------|-----------|---------|
| `Vinicius` | ✅ válido | Começa com letra, 8 caracteres |
| `Zé Maria` | ✅ válido | Acento e espaço são permitidos |
| `João_99` | ✅ válido | Letras, `_` e números |
| `ab` | ❌ inválido | Só 2 caracteres (mínimo 3) |
| `1abc` | ❌ inválido | Começa com número |
| `a<script>` | ❌ inválido | `<` e `>` não estão na lista |
| `Ana!` | ❌ inválido | `!` não está na lista |
| `   ` (só espaços) | ❌ inválido | O `trim()` deixa vazio |

> A regex também é uma **proteção**: impede que alguém digite código HTML (`<script>`) como nome.

---

## 2. `validarNome(nome)`

```js
function validarNome(nome) {
    return REGEX_NOME.test(nome);
}
```
- `function validarNome(nome)`: declara uma função que recebe um **parâmetro** chamado `nome`.
- `REGEX_NOME.test(nome)`: método das regex. Retorna **`true`** se o texto combina com o padrão, **`false`** se não.
- `return`: devolve esse resultado para quem chamou.

É uma função pequena de propósito: faz **uma coisa só**. É reaproveitada em dois lugares:
1. `entrarNoJogo()` → valida o que o usuário digitou.
2. `carregarDados()` → valida o nome que veio do localStorage (caso alguém o tenha alterado manualmente pelo F12).

---

## 3. `entrarNoJogo(evento)`

Chamada quando o formulário é enviado (clique em "Entrar" ou Enter no campo).

```js
function entrarNoJogo(evento) {
    evento.preventDefault(); // impede a página de recarregar
```
- `evento`: objeto que o navegador entrega automaticamente com informações sobre o que aconteceu (aqui, o envio do formulário).
- **Comportamento padrão de um `<form>`**: enviar os dados e **recarregar a página**. Se recarregasse, perderíamos tudo.
- `preventDefault()` **cancela esse comportamento padrão**. O JS assume o controle.

```js
    const nome = inputNome.value.trim(); // remove espaços do início e do fim
```
- `inputNome.value`: o texto digitado no campo.
- `.trim()`: remove espaços **do início e do fim** (não os do meio). `"  Ana  "` → `"Ana"`; `"Zé Maria"` continua `"Zé Maria"`.
- Guardamos em `const nome` porque não vai mudar dentro da função.

```js
    if (!validarNome(nome)) {
```
- `!` é o operador **NÃO** (negação). `!true` → `false`.
- Leia: "**se o nome NÃO for válido**".

```js
        erroNome.textContent = "Nome inválido! Use de 3 a 20 caracteres, começando com uma letra.";
```
Escreve a mensagem no parágrafo de erro. Como ele tem `role="alert"`, o leitor de tela anuncia.

> **`textContent` × `innerHTML`:** `textContent` insere **texto puro**. `innerHTML` interpretaria tags HTML. Usamos `textContent` em todo o projeto por **segurança**: nada que o usuário digitar vira código.

```js
        inputNome.classList.add("invalido");
```
`classList` é a lista de classes do elemento. `.add("invalido")` adiciona a classe → o CSS deixa a **borda vermelha**.

```js
        inputNome.focus();
```
Coloca o cursor de volta no campo, para o usuário corrigir sem precisar clicar.

```js
        return;
    }
```
`return` **encerra a função aqui**. Nada abaixo é executado se o nome for inválido. Isso se chama **retorno antecipado** (*early return*) e evita aninhar `if/else`.

```js
    erroNome.textContent = "";
    inputNome.classList.remove("invalido");
```
Se chegou aqui, o nome é válido: **limpa** o erro anterior e tira a borda vermelha.

```js
    nomeJogador = nome;
    salvarDados();
    mostrarTelaJogo();
}
```
1. Guarda o nome na variável de estado global.
2. Salva no localStorage (Requisito 4).
3. Troca para a tela do jogo.

### Fluxograma

```
submit do form
   │
   ▼
preventDefault()  ──►  lê e limpa o texto (trim)
   │
   ▼
validarNome?
   ├─ false → mostra erro, borda vermelha, foco, return
   └─ true  → limpa erro → guarda nome → salva → mostra jogo
```

---

## 4. Troca de telas

```js
function mostrarTelaJogo() {
    telaIdentificacao.classList.add("escondido");
    telaJogo.classList.remove("escondido");
    atualizarPlacar();
}
```
1. Esconde a tela de identificação (adiciona `escondido` → `display: none`).
2. Mostra a tela do jogo (remove `escondido`).
3. Chama `atualizarPlacar()`, que escreve **o nome do jogador** e a pontuação na tela. **Aqui está o "exibir o nome durante a partida".**

```js
function mostrarTelaIdentificacao() {
    telaJogo.classList.add("escondido");
    telaIdentificacao.classList.remove("escondido");
    inputNome.value = "";
    inputNome.focus();
}
```
O caminho inverso, usado ao **trocar de jogador**:
1. Esconde o jogo e mostra a identificação.
2. `inputNome.value = ""`: limpa o campo (não aparece o nome antigo).
3. `focus()`: cursor já pronto no campo.

> **Por que trocar classes e não mudar `style.display` direto?** Para manter a separação: o JS diz *qual estado* (classe), o CSS diz *como fica* (`display: none`). Se quiséssemos uma animação de sumiço, mudaríamos só o CSS.

---

## 5. Onde o nome aparece na tela

Em `atualizarPlacar()` (ver [07](07-js-pontuacao.md)):
```js
spanNomeJogador.textContent = nomeJogador;
```
E também no texto do resultado de cada rodada, em `mostrarResultado()`:
```js
nomeJogador + ": " + EMOJIS[jogador] + " " + jogador + ...
```
