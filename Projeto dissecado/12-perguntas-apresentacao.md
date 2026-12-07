# 12 – Perguntas Prováveis na Apresentação (com respostas)

O PDF diz: *"Cada estudante deverá responder a perguntas sobre o projeto"* e *"50% para conhecimento técnico demonstrado (avaliado individualmente)"*.
Tente responder **sozinho primeiro** e só depois leia a resposta.

---

## Roteiro sugerido para a demonstração (≈ 3 min)

1. Abrir o jogo. Tentar um nome inválido (`ab`, `1abc`) e mostrar o erro e a borda vermelha → **regex**.
2. Entrar com um nome válido → **nome exibido** no topo.
3. Escolher uma jogada, mostrar que "Jogar!" estava desabilitado e agora habilita. Jogar umas 4 vezes → **vitória/empate/derrota** com cores e **pontuação** somando 3/1/0.
4. Apertar **F12 → Application → Local Storage** e mostrar os dados.
5. **Fechar o navegador**, abrir de novo → nome e pontos continuam → **persistência**.
6. A+ / A- e alternar os 3 temas → **acessibilidade**. Recarregar e mostrar que continuam.
7. Navegar só com **Tab** e **Enter** para mostrar que funciona sem mouse.

---

## Estrutura e HTML

**1. Por que o projeto está dividido em pastas `css` e `js`?**
Exigência do PDF e boa prática de **separação de responsabilidades**: HTML é a estrutura, CSS a aparência, JS o comportamento. Facilita manutenção e reaproveitamento.

**2. Por que o `<script>` fica no final do `<body>`?**
Porque o script busca elementos com `getElementById`. No final, todo o HTML já foi lido e os elementos existem. No `<head>`, eles ainda não existiriam e o retorno seria `null`.

**3. Para que serve o `<meta name="viewport">`?**
Faz a página usar a largura real do celular, sem aparecer "encolhida".

**4. Para que serve `data-jogada="pedra"`?**
É um atributo de dados personalizado. Guarda a jogada de cada botão; o JS lê com `botao.dataset.jogada`. Separa o valor técnico do texto visível.

**5. Por que a tela do jogo começa com a classe `escondido`?**
Porque o jogo só deve aparecer depois da identificação. O JS remove a classe quando o nome é válido.

**6. Por que usar `<form>` e o evento `submit` no nome?**
Para o Enter no campo também enviar. O `submit` captura clique no botão **e** Enter.

**7. Para que o `novalidate` no formulário?**
Desliga a validação automática do navegador, porque fazemos a nossa própria com regex, como pede o PDF.

**8. O que fazem os atributos `aria-*`?**
Ajudam leitores de tela: `aria-label` dá nome falado, `aria-pressed` indica selecionado, `aria-live` anuncia mudanças, `aria-hidden` esconde decoração (emojis).

---

## CSS

**9. Como o tema muda de cor sem reescrever o CSS?**
Todas as cores são **variáveis CSS** (`var(--fundo)`). As regras `body.tema-escuro` e `body.tema-contraste` redefinem as variáveis. O JS só troca a classe do `<body>`.

**10. Por que `body.tema-escuro` vence a regra `body`?**
Por **especificidade**: tag + classe é mais específica que só a tag.

**11. Como o A+ aumenta a página inteira?**
Tudo usa `rem`, que é relativo à fonte do `<html>`. O JS muda só a fonte do `<html>` e tudo escala junto.

**12. Qual a diferença entre `rem` e `px`?**
`px` é fixo. `rem` é relativo à fonte do `<html>` (`2rem` = 2× essa fonte).

**13. O que faz `margin: 0 auto` no `.container`?**
Margem 0 em cima/baixo e automática nos lados: o espaço é dividido igualmente → centraliza.

**14. O que faz `box-sizing: border-box`?**
Faz o padding e a borda ficarem **dentro** da largura, então `width: 100%` não "vaza".

**15. Diferença entre Flexbox e Grid no projeto?**
Flex (barra, placar, ações) alinha itens numa direção. Grid (`.opcoes`) cria 3 colunas **iguais** com `repeat(3, 1fr)`.

**16. O que é `1fr`?**
Uma fração do espaço disponível. Três `1fr` = três partes iguais.

**17. Para que serve a `@media (max-width: 480px)`?**
Aplica regras só em telas até 480px (celular): emoji menor e botões secundários empilhados. É responsividade.

**18. Para que serve o `:focus-visible`?**
Mostra um contorno grosso no elemento focado quando se navega pelo teclado. Acessibilidade para quem não usa mouse.

**19. Por que `.erro` tem `min-height`?**
Para reservar o espaço da mensagem mesmo vazia; assim o layout não "pula" quando o erro aparece.

---

## Regex e identificação

**20. Explique a regex `/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9 _-]{2,19}$/`.**
`^` início; `[A-Za-zÀ-ÿ]` uma letra (com acento) obrigatória no início; `[A-Za-zÀ-ÿ0-9 _-]{2,19}` mais 2 a 19 caracteres entre letras, números, espaço, `_` e `-`; `$` fim. Total: 3 a 20 caracteres.

**21. O que aconteceria sem `^` e `$`?**
A regex procuraria o padrão em qualquer parte do texto. `"@@Ana"` seria aceito porque contém "Ana".

**22. Por que o `-` está no final dos colchetes?**
Dentro de colchetes, o `-` entre dois caracteres significa intervalo (`a-z`). No final, ele é o caractere hífen literal.

**23. O que faz `.test()`?**
Retorna `true` se o texto combina com a regex e `false` se não.

**24. Por que usar `trim()` antes de validar?**
Para remover espaços acidentais do início e do fim. Um nome só de espaços vira vazio e é rejeitado.

**25. O que faz `evento.preventDefault()`?**
Cancela o comportamento padrão do formulário, que é recarregar a página (e perder tudo).

**26. A regex tem alguma limitação?**
O intervalo `À-ÿ` inclui também os símbolos `×` e `÷`, então eles seriam aceitos. Para um jogo, isso não é problema. Saber disso mostra domínio do assunto.

---

## Lógica do jogo

**27. Como o computador sorteia a jogada?**
`Math.random()` gera de 0 a 0.999…; multiplicado por 3 dá de 0 a 2.999…; `Math.floor` arredonda para baixo → 0, 1 ou 2, que é o índice no array `OPCOES`.

**28. Por que `Math.floor` e não `Math.round`?**
`round` daria chances desiguais (0 e 2 teriam meia faixa) e poderia gerar 3, um índice que não existe. `floor` dá 1/3 para cada.

**29. Todas as opções têm a mesma chance?**
Sim, 33,3% cada, porque cada índice ocupa uma faixa de tamanho igual.

**30. O computador "sabe" a jogada do jogador?**
Não. `sortearJogadaComputador()` não recebe parâmetro nenhum.

**31. Como funciona `verificarResultado`?**
Se iguais → empate. Se for uma das 3 combinações vencedoras (pedra×tesoura, papel×pedra, tesoura×papel) → vitória. Qualquer outro caso → derrota.

**32. Por que não precisa testar as derrotas?**
Se não foi empate nem vitória, só pode ser derrota. São 9 combinações: 3 empates, 3 vitórias, 3 derrotas.

**33. Diferença entre `==` e `===`?**
`==` converte tipos antes de comparar (`1 == "1"` é `true`). `===` compara valor e tipo (`1 === "1"` é `false`). Usamos `===` por segurança.

**34. Por que `currentTarget` e não `target` em `selecionarJogada`?**
Se o clique for no emoji (`<span>`), `target` seria o span, sem `data-jogada`. `currentTarget` é sempre o botão que tem o ouvinte.

**35. Por que o botão "Jogar!" começa desabilitado?**
Para impedir jogar sem escolher uma opção. Ele é habilitado em `selecionarJogada`.

**36. Por que usar `className` e não `classList.add` no resultado?**
`className` substitui todas as classes, removendo a cor da rodada anterior. Com `add`, o elemento acumularia `vitoria` e `derrota`.

**37. Por que usar `textContent` e não `innerHTML`?**
Segurança. `textContent` insere texto puro; `innerHTML` interpretaria HTML, e o nome do usuário poderia virar código.

---

## Pontuação

**38. Onde estão os valores 3, 1 e 0?**
No objeto `PONTOS`. A soma é `pontuacao = pontuacao + PONTOS[resultado]`. Para mudar a regra, altera-se um único lugar.

**39. Por que chamar `atualizarPlacar()` depois de mudar a pontuação?**
Mudar a variável não muda a tela. `atualizarPlacar()` copia os valores para os elementos HTML.

**40. Qual a diferença entre "Zerar" e "Trocar jogador"?**
Zerar mantém o nome e salva zeros. Trocar apaga nome e pontos do localStorage e volta à tela de identificação.

**41. Como conferir se a pontuação está certa?**
Pontuação = vitórias × 3 + empates × 1.

---

## localStorage

**42. O que é localStorage e por que não sessionStorage?**
Armazenamento chave-valor do navegador que **persiste após fechar o navegador**. O sessionStorage é apagado ao fechar a aba, o que não atende o PDF.

**43. Que tipo de dado o localStorage guarda?**
Apenas texto (string).

**44. Por que `parseInt` ao ler a pontuação?**
Porque ela volta como texto. Sem converter, `"7" + 3` daria `"73"`.

**45. Para que servem `JSON.stringify` e `JSON.parse`?**
`stringify` transforma o objeto de estatísticas em texto para salvar; `parse` transforma de volta em objeto ao carregar. Sem isso, o objeto viraria `"[object Object]"`.

**46. O que `getItem` retorna se a chave não existe?**
`null`. Por isso checamos `!== null`.

**47. Por que validar o nome de novo ao carregar?**
O usuário pode editar o localStorage pelo F12. Validar com a regex garante que só nomes válidos sejam usados.

**48. Para que serve `|| 0` em `parseInt(pontuacaoSalva) || 0`?**
Se a conversão falhar e der `NaN`, o `||` usa 0 como valor padrão.

**49. Quando os dados são salvos?**
Ao entrar no jogo, ao fim de cada rodada e ao zerar. Sempre que o estado muda.

**50. Por que as chaves têm o prefixo `ppt_`?**
Para não conflitar com dados de outros projetos abertos na mesma origem.

---

## Acessibilidade

**51. Como funciona o aumento de fonte?**
`aumentarFonte` soma 2 em `tamanhoFonte` (até 26), e `aplicarFonte` faz `document.documentElement.style.fontSize = tamanhoFonte + "px"`. Como o CSS usa `rem`, tudo escala.

**52. Por que existem limites de fonte?**
Abaixo de 12px fica ilegível; acima de 26px o layout quebra.

**53. Como o botão alterna entre 3 temas em ciclo?**
`indexOf` acha a posição atual, soma 1 e aplica `% TEMAS.length`. Depois de "contraste" (posição 2), `3 % 3 = 0` volta para "claro".

**54. Por que `aplicarTema` remove as classes antes de adicionar?**
Para o body nunca ficar com duas classes de tema ao mesmo tempo.

**55. O que torna o alto contraste "alto contraste"?**
Preto puro, branco puro e amarelo puro: a maior diferença de luminosidade possível.

**56. O jogo funciona sem mouse?**
Sim. Todos os controles são `<button>`, então funcionam com Tab, Enter e Espaço, e o `:focus-visible` mostra onde está o foco.

---

## Funções e organização

**57. Quantas funções o projeto tem e por que tantas?**
23 (contando a `iniciar`). Cada uma faz uma tarefa específica (princípio da responsabilidade única), atendendo ao PDF: "utilizar funções JavaScript para organizar as funcionalidades". Fica mais fácil de ler, testar e reaproveitar.

**58. O que é uma função orquestradora? Dê um exemplo.**
Uma função que só chama outras na ordem certa. `jogar()` chama sorteio → regras → pontuação → exibição → salvamento.

**59. Por que passar `jogar` e não `jogar()` no `addEventListener`?**
`jogar` entrega a função para ser chamada depois, no clique. `jogar()` executaria na hora.

**60. Qual linha do script inicia tudo?**
`iniciar();`, no final. Ela liga todos os eventos e carrega preferências e dados salvos.

---

## Perguntas "e se..." (mostram domínio)

**E se quisermos que a vitória valha 5 pontos?**
Mudar `vitoria: 3` para `vitoria: 5` em `PONTOS` e ajustar o texto em `mensagens` dentro de `mostrarResultado`.

**E se adicionarmos "lagarto" e "Spock"?**
Adicionar no array `OPCOES` e no objeto `EMOJIS`, criar os botões no HTML com `data-jogada` e atualizar as combinações vencedoras em `verificarResultado`. O sorteio funciona sozinho, porque usa `OPCOES.length`.

**E se quisermos aceitar nomes de 2 caracteres?**
Mudar `{2,19}` para `{1,19}` na regex e ajustar o texto da dica e do erro.

**E se tirássemos o `preventDefault()`?**
A página recarregaria ao enviar o nome, e o jogo não abriria.

**E se tirássemos o `JSON.stringify`?**
As estatísticas seriam salvas como `"[object Object]"` e o `JSON.parse` daria erro ao recarregar.
