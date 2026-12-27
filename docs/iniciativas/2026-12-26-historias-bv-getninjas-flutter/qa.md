# QA

## Rodada 1, 2026-12-27: aprovado com ressalvas

Testado no Chromium com Playwright, nas quatro páginas, em PT e EN, em 1440, 768, 390 e 360px, e na horizontal em 844x390.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A abertura vem logo depois do cabeçalho e antes do capítulo 01, em 1440 e 390. |
| CA2 | passou | Nenhum acordeão. Cada imagem está no movimento que comprova; movimentos sem imagem usam o tratamento de texto. |
| CA3 | passou | Telas de celular: 300 a 372px em 1440 e 241 a 296px em 390, com arquivo de pelo menos 3 vezes a largura. Nenhuma imagem ampliada acima do arquivo. |
| CA4 | passou | Crachás, quadro e papéis sem nome legível, conferidos com zoom de 3 a 6 vezes. Texto corrido dos três artefatos do BV ilegível no próprio arquivo, então também na ampliação. No PDI, só o nome do Gabriel aparece. |
| CA5 | passou, com ressalvas | Mouse, toque e teclado abrem, trocam e fecham. O foco fica preso e volta ao link de origem nas 25 imagens. Aproximada, o arrasto rola nos dois eixos sem trocar de imagem. Ver falhas 1 a 3. |
| CA6 | passou | Nenhum texto de interface em português no EN, nem o contrário. Rótulo "Story", título da aba, `alt` e `aria-label` traduzidos. |
| CA7 | passou | Sem rolagem horizontal nem conteúdo cortado nas larguras pedidas e em 844x390. |
| CA8 | passou | WebP com dimensões corretas, carga preguiçosa fora da abertura. Por página: BV 358 KB, GetNinjas 780 KB, Flutter 322 KB, cadastro e acesso 246 KB. |
| CA9 | passou | Os 7 itens do índice levam à seção e ficam ativos. Progresso, idioma, voltar e próxima história funcionam. |
| CA10 | passou | Textos e números iguais aos da `main`. Só entraram rótulos, legendas e notas previstos no design. |
| CA11 | passou | Sem JavaScript, tudo visível e o link abre a imagem. Com movimento reduzido, nada fica oculto. |
| CA12 | passou | Ecossistema, cinco telas da GetNinjas, dois mapas, maturidade, próximos ciclos e quatro telas de acesso conferidos lado a lado com a fonte: textos, valores, setas e estrutura iguais. Fluxos da GetNinjas, pulso e jornada mapeada sem diferença visível para a fonte. |

### Falhas

| Nº | Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- | --- |
| 1 | média | `getninjas`, M.03, fluxo do eletricista. Em 1440px, abrir a ampliação: a imagem aparece com 1240 de 2048px (60,5%), logo acima do limite de 60%, e o "Aproximar" não aparece. O texto fica menor do que no recorte da página (escala 0,61 contra 0,86) e quase ilegível, sem forma de aumentar. Afeta janelas a partir de cerca de 1430px. Sugestão: subir o limite ou mostrar o botão sempre nessa imagem. | frontend |
| 2 | baixa | Celular na horizontal (844x390), `flutter`, imagem 3 (próximos ciclos): ao abrir, o título da legenda aparece cortado ao meio acima do "Aproximar". Rolando, a legenda aparece inteira. | frontend |
| 3 | baixa | Em 844x390, algumas imagens abrem um pouco menores do que na página: pulso 692 contra 784px (tem "Aproximar"), foto do time do BV 692 contra 746px e jornada do BV 692 contra 698px (sem "Aproximar"). As margens das setas ocupam a largura. | frontend |

### Regressão

`index.html` e as 15 páginas de `cases/`: nenhuma imagem ou link interno quebrado, nenhuma referência aos arquivos removidos e nenhum erro de script. `index.html` e `santander.html` não foram alterados.

As fontes não estão no repositório nem no histórico. Nenhum dado pessoal na documentação da iniciativa.

### Problemas que já existiam

- Resultados em inglês: a perna do "y" de "Journey" e "Weekly" sai cortada no número em degradê. Igual na `main`.
- Com movimento reduzido, o índice ainda rola com animação (`scroll-behavior: smooth`). Igual em `santander.html`.
- PDI: rótulos do gráfico de skills cortados pela própria ferramenta ("tipação", "icas e dados"). Está assim na captura de origem.
- Pulso do time: uma linha de "Origem da demanda" está sem nome. O arquivo é o mesmo da `main`.
- As quatro páginas não têm `og:image` nem descrição para compartilhamento.

### Não testado e por quê

- Safari, Firefox e aparelho físico: só o Chromium foi usado, com toque emulado.
- Leitor de tela: conferidos só nomes acessíveis, foco e `aria-live` no código.
- Clarity e Vercel Insights: sem acesso no ambiente de teste.
- Produção: a iniciativa ainda não foi publicada.

## Correções depois da rodada

Conferidas pelo PM com script e captura, sem nova rodada do QA.

- Falha 1: limite do "Aproximar" subiu de 60% para 75% da largura do arquivo. O botão aparece no fluxo do eletricista em 1440px.
- "y" e "g" cortados nos resultados: corrigido no estilo compartilhado das 15 histórias. Sem sobreposição nem rolagem horizontal em 1440 e 390px, em inglês.
- Falhas 2 e 3, de gravidade baixa e só com o celular na horizontal, ficam registradas.
