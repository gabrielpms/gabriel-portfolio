# Design: visualização de histórias, teste com Santander Way

Protótipo: `prototipo/index.html`, gerado a partir de `cases/santander.html`. O que é novo está marcado com `NOVO` no CSS, no HTML e no script. Textos dos capítulos, índice, barra de progresso e seções finais são os do site.

## Ideia

As telas são o conteúdo, não enfeite: sem moldura de celular, em tamanho de leitura e sobre fundos da paleta do portfólio. O vermelho e o turquesa do app aparecem só dentro das telas. Os fundos são verde, menta e escuro, e na abertura o vermelho fica concentrado na tela central.

## O que muda na página

| Área | Antes | Agora |
| --- | --- | --- |
| Abertura | Não existia | `.open`: tela inicial inteira no centro e recortes legíveis das outras quatro. Cada recorte abre a tela completa |
| Capítulo 03 | Tela inicial | Só texto; a tela passou para a abertura e para M.01 |
| Movimentos | Acordeão `.mv` | Blocos `.mvt`, sempre abertos |
| Coluna da história | `.doc .in` com 1160px | 1288px. Os textos mantêm a largura de leitura |
| Dados do projeto no celular | Uma pílula por linha | Duas colunas até 560px: a primeira tela sobe de cerca de 990px para 580px. Conteúdo igual |
| Resultados no celular | Cortados | Uma coluna até 560px |

Sai do CSS: `.mv`, `.gallery`, `.shotf`, `.cfig`, `.cphones`, `.phone`, `.art`.

## Componentes novos

- **`.mosaic` e `.tile`**: abertura. O recorte é CSS sobre o mesmo arquivo: `--ar` define a proporção e `--y` a altura do corte. Até 900px vira uma faixa horizontal de telas inteiras, com a seguinte aparecendo na borda.
- **`.mvt`**: movimento, com título e texto, área da tela (`.stage`) e legenda (`.cap`).
  - `.full`: texto acima e duas telas embaixo, desalinhadas (M.01). No celular, faixa horizontal.
  - `.split`: texto e tela lado a lado (M.02); `.flip` inverte (M.03).
  - `.inset`: texto e tela no mesmo cartão (M.04).
  - `.text`: sem imagem (M.05). Fundo verde e parágrafo em serifada, para fechar a sequência com peso próprio.
- **Fundos**: `.s-green`, `.s-tint`, `.s-ink`. Alterne entre blocos vizinhos.
- **`.shot`**: tela clicável, com botão de ampliar de 44px.
- **`.lb`**: ampliação, em `<dialog>`.

Os blocos empilham pela largura disponível (`@container`), não pela da janela.

## Ampliação

- Abre na tela clicada, com contador, título e legenda. Anterior e próxima dão a volta nas pontas.
- Fecha por botão, Esc ou clique no fundo. O foco começa em Fechar, circula entre os três botões e volta à tela de origem.
- Setas do teclado navegam. No toque, desliza com `scroll-snap`.
- As legendas são texto fixo no HTML, uma por tela. Assim o script de idiomas as traduz sem mudança.
- Sem JavaScript, cada tela é um link para a própria imagem. Não há estado de carregamento nem vazio.

## Estados e movimento

- Hover: a tela sobe 4px e o botão ou rótulo muda para menta.
- Foco: contorno `--gd` sobre claro e `--mint` sobre escuro.
- Entrada com `.rv`, já existente. A regra global de `prefers-reduced-motion` cobre tudo, e o script também troca a rolagem suave por imediata.

## Imagens

Cinco arquivos `assets/img/santander-way-{inicio,fatura,limite,bateu-ganhou,menu}.webp`, 738x1448, cerca de 200 KB no total, sem metadados. Barras de status e de navegação do Android recortadas igualmente em todas. Na abertura, sem carga preguiçosa; nas demais, `loading="lazy"`.

## Reaproveitamento em outras histórias

- Troque os arquivos, os `data-shot`, as legendas e os valores `--ar` e `--y`. Tela central: a que melhor resume o produto. Recortes: o trecho que prova a decisão.
- **Captura de desktop:** use `.full` com uma única tela, `.shot` a 100% da largura e raio de 14px. Na abertura, a captura inteira ocupa as três colunas e os recortes ficam na linha de baixo. Na ampliação, a legenda vai para baixo da imagem. Essa variação ainda não está no protótipo.
- No celular, captura de desktop entra recortada no trecho principal; a ampliação mostra a tela inteira.
- Largura exibida: no máximo metade da largura do arquivo.

## Textos PT/EN

"Já existe" indica chave presente no dicionário `EN`.

| Uso | PT | EN |
| --- | --- | --- |
| `aria-label` da abertura | Telas do app | App screens |
| Rótulo e título | Início | Home |
| Rótulo e título | Faturas | Bills |
| Rótulo e título | Limite | Limit |
| Rótulo e título | Bateu Ganhou | Bateu Ganhou |
| Rótulo e título | Menu | Menu |
| Texto oculto dos links | Ampliar tela | Enlarge screen |
| Legenda da abertura | Principais telas depois da reestruturação: início, faturas, limite, Bateu Ganhou e menu. | Já existe |
| Nota da abertura | Telas do app em 2025. Nome, cartão e valores são fictícios; CPF oculto. | App screens from 2025. Name, card number and amounts are fictitious; tax ID hidden. |
| Legenda M.01 | Início e menu, ligados pela mesma barra de navegação. | Home and menu, connected by the same navigation bar. |
| Legenda M.02 e ampliação | Acompanhamento de fatura: faturas em atraso, fechadas e abertas numa mesma linha do tempo. | Já existe |
| Legenda M.03 e ampliação | Uso de crédito: limite total, disponível e a composição entre faturas e parcelas. | Já existe |
| Legenda M.04 e ampliação | Bateu Ganhou: escolha da meta de gastos mensais. | Bateu Ganhou: choosing a monthly spending goal. |
| Ampliação, início | Tela principal do app Santander Way | Já existe |
| Ampliação, menu | Menu: perfil, atendimento e lista de produtos. | Menu: profile, support and product list. |
| `alt` início | Tela inicial do Santander Way: cartão, fatura, limite disponível e atalhos | Santander Way home screen: card, bill, available limit and shortcuts |
| `alt` fatura | Tela de acompanhamento de fatura | Já existe |
| `alt` limite | Tela de uso de crédito e limite disponível | Já existe |
| `alt` Bateu Ganhou | Tela do programa Bateu Ganhou com as metas de gastos mensais | Bateu Ganhou program screen with the monthly spending goals |
| `alt` menu | Menu do Santander Way: perfil, atendimento e lista de produtos | Santander Way menu: profile, support and product list |
| `aria-label` da ampliação | Telas do app ampliadas | Enlarged app screens |
| `aria-label` | Fechar | Close |
| `aria-label` | Tela anterior | Previous screen |
| `aria-label` | Próxima tela | Next screen |

## Proposta para o design system, depois da aprovação

- Token `--tint` `#D5E5DA`: fundo de destaque sobre painel claro. O `--paper` não separa uma tela branca do fundo.
- Token `--shot`: sombra esverdeada das telas.
- Componentes `.mosaic`, `.mvt`, `.stage`, `.shot` e `.lb`.

## Mudança depois do QA

Na ampliação, a tela é dimensionada pela largura (até 480px) e rola na vertical quando não cabe. No celular e no tablet em pé, a legenda fica acima da imagem, para não se esconder abaixo da dobra.
