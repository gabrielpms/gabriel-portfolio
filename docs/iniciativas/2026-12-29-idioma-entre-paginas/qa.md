# QA

## Rodada 2, 2026-12-29: aprovado

Commit 5bf9a28 comparado com `origin/main` (7daa15b), no Chromium com servidor local. A falha média da rodada 1 foi corrigida. Resta uma ressalva baixa.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Página inicial com `#pt`: uma história por categoria (Volkswagen, Involves e Plots) abriu em português. |
| CA2 e CA3 | não repetidos | Passaram na rodada 1. |
| CA4 | passou | Na Wine sem `#`, trocas PT, EN e PT: a última escolha valeu na próxima história e na volta ao portfólio. |
| CA5 | passou | `localStorage` bloqueado, 16 páginas com `#pt`, `#en` e sem `#`: 48 de 48 abriram no idioma certo, trocaram no botão e não deram erro no console. |
| CA6 | passou | Diff das 16 páginas: duas linhas trocadas em cada uma, a do botão e a da abertura. São idênticas nas 15 histórias. Na página inicial só mudam o nome do atributo do botão, que já era outro, e o `lang` do CA8. |
| CA7 | passou | 16 páginas, de `#pt` para EN e de `#en` para PT: 32 de 32 mantiveram a escolha ao recarregar, na página seguinte, ao voltar pelo navegador e em mais uma história. O botão tira só o idioma da URL, preserva o `?x=1` e não cria entrada no histórico. |
| CA8 | passou | Página inicial em português com `lang="pt-BR"` na abertura, por `#pt`, por português salvo e com `localStorage` bloqueado. Sem `#`, segue `en`. Na `main`, `#pt` dá `en`. |

Hash de capítulo: nas 15 histórias (`#mudar`) e na página inicial (`#conteudo`), trocar o idioma manteve o hash e o idioma escolhido, inclusive ao recarregar.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | Abrir uma história com `#pt`, ir a um capítulo pelo índice, trocar para EN, voltar pelo navegador e recarregar: a página volta ao português, porque a entrada anterior do histórico ainda tem `#pt`. Voltar sem recarregar mantém o inglês. Ocorre nas 16 páginas. É parente do caso já aceito na spec, mas com a troca feita na própria página. Não impede a publicação. | frontend |

### Problemas que já existiam

- Os casos (a), (b) e o inverso de (b), registrados na rodada 1, foram resolvidos nesta rodada.

### Não testado e por quê

- Safari e Firefox: só o Chromium foi usado.
- Posição da rolagem ao trocar o idioma em um capítulo: a rolagem suave ainda estava em curso na medição, então o número não serve.
- Telas e textos: não repetidos, porque as duas linhas alteradas não tocam em layout nem em texto.

## Rodada 1, 2026-12-29: aprovado

Aprovado com uma ressalva média. Testado no Chromium com servidor local, comparando a branch com `origin/main` (7daa15b).

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Página inicial com `#pt`, vídeo pulado, uma história aberta por categoria (Volkswagen, Involves e Plots) em nova aba: as três em português. Na `main`, as mesmas três abrem em inglês. As categorias trazem links para as 15 histórias. |
| CA2 | passou | Nas 15 histórias abertas com `#pt`, a próxima história e a volta ao portfólio ficam em português. |
| CA3 | passou | Primeira visita sem `#` em inglês na página inicial e nas 15 histórias. Com português salvo, `#en` abre em inglês e a página seguinte também, nas 15 e na página inicial. |
| CA4 | passou, com ressalva | Seis combinações de página, `#` e botão: a escolha vale na história seguinte e na volta ao portfólio. Deixa de valer se a pessoa recarrega ou volta a uma página com `#pt` (ver Falhas). |
| CA5 | passou | `localStorage` bloqueado, 16 páginas com `#pt`, `#en` e sem `#`: 48 de 48 no idioma certo e sem erro no console. |
| CA6 | passou | Uma linha trocada em cada uma das 16 páginas, idêntica em todas. O texto visível das 15 histórias é igual ao da `main` nos dois idiomas. |

Regressão: nenhum erro novo no console. Página inicial e história do BV vistas em 1440, 768 e 390px, em PT e EN, na primeira tela: sem corte nem rolagem horizontal. A do BV é idêntica à `main` pixel a pixel; a inicial varia entre duas capturas da própria `main`, então foi conferida a olho. O botão de idioma funciona pelo teclado, com foco visível.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média | A mudança piora o caso (b) abaixo. Abrir `/#pt` ou `/cases/wine#pt`, clicar em EN, recarregar (ou ir a outra página e usar o voltar do navegador) e abrir outra história. Na `main`, só a página com `#pt` volta ao português e a seguinte abre em inglês. Na branch, o `pt` é gravado por cima da escolha e as seguintes abrem em português, até a pessoa trocar de novo. Sugestão: tirar o `#pt` ou `#en` da URL ao clicar no botão, o que também resolve o problema antigo. | frontend |

### Problemas que já existiam

- (a) Confirmado: a página inicial em português mantém `lang="en"` no `<html>`, porque o arquivo já nasce com `en`. Só vira `pt-BR` depois de trocar para EN e voltar para PT. Afeta leitores de tela. As histórias não têm o problema.
- (b) Confirmado: quem abre com `#pt`, troca para EN e recarrega volta ao português naquela página. A mudança piora o efeito, como descrito em Falhas.
- O inverso de (b), com `#en` e troca para PT, já perde a escolha na `main`, inclusive nas páginas seguintes, e continua igual. Testado em `/cases/wine`.

### Não testado e por quê

- Safari e Firefox: só o Chromium foi usado.
- Fontes, Clarity e Vercel Insights: recursos externos bloqueados ou inexistentes no servidor local. O 404 do Insights foi desconsiderado.
- Telas além da primeira dobra e das duas páginas citadas: a mudança não toca em layout nem em texto.
- Contraste, imagens e desempenho: nada disso muda.
