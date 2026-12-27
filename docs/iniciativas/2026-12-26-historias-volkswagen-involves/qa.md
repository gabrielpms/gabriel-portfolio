# QA

## Rodada 1, 2026-12-27: aprovado com ressalvas

Testado no Chromium com Playwright, nas cinco páginas, em PT e EN, em 1440, 768, 390 e 360px, e na horizontal em 844x390, com as fontes reais do site.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A abertura vem depois do cabeçalho e antes do capítulo 01, em todas as larguras. |
| CA2 | passou | Nenhum acordeão. Cada imagem está no movimento que comprova; movimentos sem imagem usam o tratamento de texto. |
| CA3 | passou | Telas do app VW: 320px em 1440 e 241px em 390, com arquivo de mais de 3 vezes a largura. Horizontais ocupam o bloco (813 a 1161px em 1440), com arquivo de 2 a 3,4 vezes. Nenhuma ampliada acima do arquivo. |
| CA4 | passou | Sem QR code, comentário do editor ou rótulo do editor. PDI: nome, foto e respostas pessoais são barras. Critic companion: nomes de lojas ilegíveis no arquivo e na ampliação. Só aparecem o Gabriel e as personas. |
| CA5 | passou, com ressalvas | Mouse, toque e teclado abrem, trocam e fecham. O foco fica preso e volta ao link de origem em todas as imagens. "Aproximar" aparece em todas as horizontais e alcança as quatro bordas. Ver falhas 1 e 2. |
| CA6 | passou | Interface, `alt`, `aria-label`, "Story" e título da aba traduzidos, nos dois sentidos da troca. |
| CA7 | passou | Sem rolagem horizontal nem texto cortado nas larguras pedidas. |
| CA8 | passou | WebP com dimensões corretas; só a abertura carrega antes de rolar. Volkswagen 645 KB, Involves 446 KB, design system 181 KB, uso contínuo 222 KB, uso rápido 384 KB. |
| CA9 | passou | Os 7 itens do índice levam à seção e ficam ativos. Progresso, idioma, voltar e próxima história funcionam. |
| CA10 | passou | Textos e números iguais aos da `main`. Só mudaram as três legendas previstas no design e entraram rótulos e notas. |
| CA11 | passou | Sem JavaScript, tudo visível e o link abre a imagem. Com movimento reduzido, nada fica oculto. |
| CA12 | passou | As 17 imagens conferidas com a fonte: textos, valores, curvas e estrutura iguais. Os trechos retirados são os relatados no design. |

Números de resultado: nenhuma letra cortada em 1440, 768 e 360px, em PT e EN. O caso mais justo é "Multidisciplinary" em 768px, que ocupa toda a largura do cartão e ainda cabe inteiro.

CSS e JavaScript iguais aos de `cases/flutter.html`, com exceção do dicionário de cada página e do bloco "só desta página".

### Falhas

| Nº | Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- | --- |
| 1 | baixa | `involves`, PDI, em inglês, 1440x900: ao abrir a ampliação, a segunda linha da legenda ("...Personal data hidden.") fica cortada acima do "Zoom in". Rolando, aparece inteira. | frontend |
| 2 | baixa | Celular na horizontal (844x390), cinco páginas: as imagens horizontais abrem com 692px, um pouco menos que na página (712 a 784px), e a legenda só aparece ao rolar. "Aproximar" resolve a leitura. É a mesma ressalva da rodada de BV, GetNinjas e Flutter. | frontend |
| 3 | baixa | `involves-ferramentas-rapidas`, M.01, em 390px: o recorte mostra só uma faixa branca no lugar da tela analisada, e a nota "Tela analisada desfocada" fica sem sentido até abrir a ampliação. | designer |

### Regressão

`index.html` e as 15 páginas de `cases/`: nenhuma imagem ou link interno quebrado, nenhuma referência às 14 imagens removidas e nenhum erro de script. `index.html` não foi alterado.

### Problemas que já existiam

- Ao seguir de Involves para Avanade em inglês, o título da aba continua "História Avanade".

### Não testado e por quê

- Safari, Firefox e aparelho físico: só o Chromium foi usado, com toque emulado.
- Leitor de tela: conferidos só nomes acessíveis, foco e textos alternativos.
- Clarity e Vercel Insights: sem acesso no ambiente de teste.
- Produção: a iniciativa ainda não foi publicada.

## Correção depois da rodada

- Falha 3: o recorte do Critic companion no celular agora mostra parte da tela analisada, desfocada, e o andamento da análise. Conferido pelo PM em 390px, sem nova rodada do QA.
- Falhas 1 e 2, de gravidade baixa, ficam registradas.
