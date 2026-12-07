# 08 – JavaScript: Persistência com localStorage (Requisito 4)

> **PDF:** "Utilizar localStorage para armazenar: Nome do jogador; Pontuação. Os dados deverão permanecer disponíveis mesmo depois que o navegador for fechado e aberto novamente."

---

## 1. O que é o localStorage

É um pequeno "armazém" que o **navegador** oferece para cada site.

| Característica | Detalhe |
|----------------|---------|
| Formato | Pares **chave → valor** |
| Tipo dos valores | **Somente texto (string)** |
| Duração | **Permanente**: continua após fechar a aba, o navegador ou desligar o PC. Só some se o código apagar ou o usuário limpar os dados do navegador |
| Escopo | Por **origem** (protocolo + domínio + porta). Um site não lê o do outro |
| Tamanho | Cerca de 5 MB |
| Onde fica | No computador do usuário, não em servidor |

### Comparação

| | localStorage | sessionStorage | Variável JS |
|---|---|---|---|
| Sobrevive a recarregar a página | Sim | Sim | **Não** |
| Sobrevive a fechar o navegador | **Sim** | Não | Não |

Por isso o PDF pede **localStorage**: é o único dos três que atende "fechar e abrir de novo".

### Os 4 métodos

```js
localStorage.setItem("chave", "valor");   // grava (ou sobrescreve)
localStorage.getItem("chave");            // lê → "valor" (ou null se não existir)
localStorage.removeItem("chave");         // apaga um item
localStorage.clear();                     // apaga tudo do site (não usamos)
```

### Como ver na prática
Abra o jogo → **F12** → aba **Application** (Chrome/Edge) ou **Armazenamento** (Firefox) → **Local Storage** → clique no endereço. Jogue uma rodada e veja os valores mudarem.

---

## 2. O que o projeto salva

| Chave | Exemplo de valor | Salvo por |
|-------|------------------|-----------|
| `ppt_nome` | `Vinicius` | `salvarDados()` |
| `ppt_pontuacao` | `7` | `salvarDados()` |
| `ppt_estatisticas` | `{"vitorias":2,"empates":1,"derrotas":1}` | `salvarDados()` |
| `ppt_fonte` | `18` | `aplicarFonte()` (ver [09](09-js-acessibilidade.md)) |
| `ppt_tema` | `escuro` | `aplicarTema()` (ver [09](09-js-acessibilidade.md)) |

Os dois primeiros são os exigidos pelo PDF; os outros são extras.

---

## 3. `salvarDados()`

```js
function salvarDados() {
    localStorage.setItem(CHAVE_NOME, nomeJogador);
```
Grava o nome na chave `"ppt_nome"`.

```js
    localStorage.setItem(CHAVE_PONTUACAO, pontuacao);
```
Grava a pontuação. Atenção: `pontuacao` é **número** (7), mas o localStorage **converte automaticamente para texto** (`"7"`). Na hora de ler, teremos que converter de volta.

```js
    // localStorage só guarda texto, por isso o objeto vira JSON
    localStorage.setItem(CHAVE_ESTATISTICAS, JSON.stringify(estatisticas));
}
```

### Por que `JSON.stringify`?
Se gravássemos o objeto direto:
```js
localStorage.setItem("x", { vitorias: 2 });
localStorage.getItem("x");  // → "[object Object]"   ← a informação se perdeu!
```
**JSON** (*JavaScript Object Notation*) é um formato de **texto** que representa objetos.
- `JSON.stringify(objeto)` → transforma objeto em texto.
  `{ vitorias: 2, empates: 1, derrotas: 1 }` → `'{"vitorias":2,"empates":1,"derrotas":1}'`
- `JSON.parse(texto)` → faz o caminho inverso, texto em objeto.

### Quando `salvarDados()` é chamada
1. `entrarNoJogo()` → logo após validar o nome.
2. `jogar()` → ao fim de **cada rodada**.
3. `zerarPontuacao()` → após zerar.

Ou seja, salvamos **sempre que o estado muda**. Se o usuário fechar o navegador no meio do jogo, nada se perde.

---

## 4. `carregarDados()`

Roda **uma vez**, quando a página abre (chamada por `iniciar()`).

```js
function carregarDados() {
    const nomeSalvo = localStorage.getItem(CHAVE_NOME);
    const pontuacaoSalva = localStorage.getItem(CHAVE_PONTUACAO);
    const estatisticasSalvas = localStorage.getItem(CHAVE_ESTATISTICAS);
```
Lê os três itens. Cada um vem como **texto**, ou **`null`** se nunca foi salvo (primeira visita, ou depois de "Trocar jogador").

```js
    if (pontuacaoSalva !== null) {
        pontuacao = parseInt(pontuacaoSalva) || 0;
    }
```
- `!== null`: "se existe algo salvo".
- `parseInt("7")` → `7`: converte texto em **número inteiro**. Sem isso, `"7" + 3` daria `"73"` (concatenação de texto) em vez de `10`!
- `|| 0`: se o `parseInt` falhar (texto inválido como `"abc"`), ele retorna `NaN` (*Not a Number*). `NaN` é considerado "falso", então o `||` usa o `0`. É um **valor padrão de segurança**.

```js
    if (estatisticasSalvas !== null) {
        estatisticas = JSON.parse(estatisticasSalvas);
    }
```
Transforma o texto JSON de volta em objeto: `'{"vitorias":2,...}'` → `{ vitorias: 2, ... }`.

```js
    // Se já existe um jogador salvo, vai direto para o jogo
    if (nomeSalvo !== null && validarNome(nomeSalvo)) {
        nomeJogador = nomeSalvo;
        mostrarTelaJogo();
    }
}
```
- Duas condições com `&&`: **existe** um nome **e** ele é **válido** pela regex.
- A segunda checagem protege contra um nome alterado manualmente no F12 (ex.: alguém colocou `<b>hack</b>`).
- Se tudo certo: restaura o nome e **pula a tela de identificação**. `mostrarTelaJogo()` chama `atualizarPlacar()`, que mostra o nome e a pontuação recuperados.
- Se não houver nome: nada acontece, e a tela de identificação (que já está visível por padrão no HTML) continua.

---

## 5. Ciclo de vida dos dados

```
1ª visita
  getItem → null → tela de identificação
  digita "Ana" → salvarDados() → ppt_nome = "Ana", ppt_pontuacao = "0"
  joga 3 rodadas → a cada uma salvarDados() → ppt_pontuacao = "5"

Fecha o navegador ... abre de novo

  carregarDados()
    getItem("ppt_pontuacao") → "5" → parseInt → 5
    getItem("ppt_nome") → "Ana" → válido → mostrarTelaJogo()
  Tela mostra: Jogador: Ana | Pontuação: 5   ✅ requisito cumprido

Clica "Trocar jogador"
  removeItem(...) → itens apagados → volta para identificação
```

---

## 6. Armadilhas comuns (boas para perguntas)

| Armadilha | Solução no projeto |
|-----------|--------------------|
| localStorage só guarda texto | `parseInt` ao ler número; `JSON.stringify`/`JSON.parse` para objeto |
| `getItem` de chave inexistente retorna `null` | Sempre checamos `!== null` antes de usar |
| Dado salvo pode ter sido adulterado | Validamos o nome com a regex e usamos `|| 0` na pontuação |
| Mudar a variável não salva sozinho | Chamamos `salvarDados()` após cada mudança |
| Dados "sumiram" ao trocar de navegador | Cada navegador (Chrome, Edge, Firefox) tem o **seu** localStorage. Na apresentação, use sempre o mesmo navegador |
| Aba anônima | No modo anônimo, o localStorage é apagado ao fechar a janela. Não demonstre a persistência em aba anônima |
