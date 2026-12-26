# Nova visualização de histórias, teste com Santander Way

**Pedido do Gabriel:** focar na visualização dos cases, com uma interface melhor, que aplique melhor as imagens. Imagens ruins devem ser recriadas. Primeiro teste no case Santander Way.

## Problema e objetivo

Quem avalia o portfólio (recrutadores e líderes de design e produto) quer ver o produto e entender a decisão por trás dele. Hoje, na história Santander Way:

- a primeira imagem só aparece no terceiro capítulo, depois de cerca de 2.700px de texto;
- as telas de fatura e limite ficam escondidas em um acordeão fechado e aparecem com cerca de 170px de largura;
- a visão geral junta cinco telas em um único arquivo, ilegível no celular;
- os arquivos são cópias de 170 a 270px de largura ampliadas, com texto borrado;
- Bateu Ganhou não aparece ao lado do movimento que o explica.

Com a mudança, as telas conduzem a história: aparecem logo no início, legíveis, ao lado do movimento que cada uma comprova, e podem ser ampliadas.

## Escopo

- Inclui: `cases/santander.html` e as imagens dessa história. A solução deve ser um padrão reaproveitável nas demais.
- Não inclui: outras histórias, `index.html`, números novos de resultado, back-end.

## Comportamento

1. **Cabeçalho:** continua só com título e dados do projeto. Tirar as imagens dele foi uma decisão anterior.
2. **Abertura visual:** logo depois do cabeçalho, um painel mostra as cinco telas do app em composição, antes do primeiro capítulo.
3. **Movimentos:** deixam de ser acordeão. Cada movimento com tela (navegação, fatura, limite, adoção) mostra texto e imagem juntos, sempre abertos, com a tela grande o suficiente para ser lida. Design System entre squads não tem imagem: recebe tratamento só de texto, sem imagem inventada.
4. **Ampliar:** toda tela abre em tamanho grande, com legenda, anterior e próxima, e fecha por botão, Esc e clique fora. No celular, também é possível passar as telas com o dedo.
5. **Celular:** nenhuma imagem depende de zoom do navegador; uma tela por vez pode ocupar quase toda a largura.
6. **Sem JavaScript ou com movimento reduzido:** todas as telas e textos continuam visíveis.

## Conteúdo

- Os textos dos capítulos são mantidos. Só legendas, rótulos e controles podem ser novos, em português e inglês.
- Fonte das imagens: cinco capturas originais de 738x1600 fornecidas pelo Gabriel (início, faturas, limite, Bateu Ganhou, menu). Não entram no repositório, que é público.
- As versões publicadas trocam dados pessoais e valores financeiros por fictícios, com a mesma tipografia e cor da tela: nome no cartão e no menu, trecho do CPF e final do cartão em todas as telas. Nada mais do conteúdo das telas é alterado. A barra de status e a barra de navegação do Android podem ser recortadas.
- Uma nota discreta informa: "Telas do app em 2025. Nome, cartão e valores são fictícios; CPF oculto."

## Critérios de aceite

- [x] CA1: a primeira tela do app aparece antes do capítulo 01, em 1440px e 390px.
- [x] CA2: os cinco movimentos estão visíveis sem clique, e navegação, fatura, limite e adoção têm a tela correspondente junto do texto.
- [x] CA3: nos movimentos, a tela principal tem pelo menos 280px de largura em 1440px e 240px em 390px, e o arquivo servido tem pelo menos o dobro da largura exibida, respeitado o máximo de 738px do original.
- [x] CA4: nenhuma imagem publicada ou metadado contém o nome real, o CPF ou o final do cartão originais.
- [x] CA5: toda tela pode ser ampliada; anterior, próxima e fechar funcionam por mouse, teclado e toque; o foco fica preso na ampliação e volta à tela de origem ao fechar.
- [x] CA6: todos os textos novos, `alt` e `aria-label` aparecem em português e inglês, inclusive com a ampliação aberta.
- [x] CA7: sem rolagem horizontal da página nem conteúdo cortado em 1440px, 768px, 390px e 360px, incluindo a grade de resultados.
- [x] CA8: imagens em WebP com `width` e `height`, e carga preguiçosa fora da abertura; soma das imagens da página abaixo de 600 KB.
- [x] CA9: índice lateral, barra de progresso, troca de idioma e próxima história continuam funcionando.
- [x] CA10: textos dos capítulos e números de resultado iguais aos da `main`.
- [x] CA11: com `prefers-reduced-motion` ou sem JavaScript, todo o conteúdo fica visível.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | sim | Imagens tratadas, protótipo e `design.md` |
| frontend | sim | `cases/santander.html` |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity, já instalado: profundidade de rolagem até o capítulo de resultados e cliques nas telas ampliadas, antes e depois.

## Decisões e suposições

- "Cases" foi lido como a página de cada história. A lista de histórias na página inicial fica fora deste teste.
- As imagens não são redesenhadas: as originais têm qualidade suficiente e são evidência real do trabalho.
- Os resultados cortados no celular, já achados pelo QA em outras histórias, são corrigidos aqui só no Santander Way.
- Desenvolvimento segue sem esperar o ok do protótipo, porque nada é publicado antes do ok do Gabriel no pull request.
- O cabeçalho no celular passa a mostrar os dados do projeto em duas colunas, para a primeira tela aparecer mais cedo.

## Ajustes ao protótipo para o desenvolvimento

- O botão de ampliar não pode cobrir conteúdo da tela: em M.01 ele tampa parte do rótulo "Menu". Colocar no canto da área de fundo, fora da tela.
- Em M.02 e M.03, no desktop, a legenda fica longe do texto e sobra um vazio no meio. Agrupar texto e legenda e centralizar na altura da tela.

## Correções depois do QA, rodada 1

- A tela ampliada nunca pode ficar menor do que na página. Largura definida pela janela (até 480px, sem passar de 738px do arquivo); quando a altura não couber, a tela rola na vertical dentro da ampliação, com fechar, anterior e próxima sempre visíveis.
- As quatro imagens antigas desta história saem do site, substituídas pelas novas.
- A nota da abertura passa a dizer que o CPF está oculto, não que é fictício.

## Valores fictícios, a pedido do Gabriel

| Tela | Valor publicado |
| --- | --- |
| Limite | total R$ 20.200,00; disponível R$ 20.020,00; faturas + compras recentes R$ 180,00; parcelas a vencer R$ 0,00 |
| Faturas | Ago. R$ 150,00; Set. R$ 170,00; Out. R$ 180,00 |
| Bateu Ganhou | Ouro R$ 2.000,00; Prata R$ 1.500,00 |

Os estados das faturas, os gráficos e o resto das telas não mudam. A nota da abertura passa a citar os valores.

- [x] CA12: nenhuma imagem publicada mostra os valores originais, e os retoques não se percebem na ampliação.
