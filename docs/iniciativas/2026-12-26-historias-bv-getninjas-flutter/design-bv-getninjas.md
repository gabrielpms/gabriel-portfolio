# Design: Banco BV e GetNinjas

Base: `cases/santander.html` publicado, com as mesmas classes e a mesma ampliação. Aqui está só o que muda. Textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página.

## Peças novas, comuns às duas páginas

- **`.mvt.full.wide` e `.cut`**: os mesmos de `design-flutter.md`, para captura horizontal. Aqui o `.stage` pode ter mais de uma captura, uma abaixo da outra. No celular a imagem aparece inteira, sem `--iw --x --y --w --h`; a exceção é o fluxo do eletricista. Sem essas variáveis, anule o `aspect-ratio` de `.cut` e o `position:absolute` da imagem. Sem `.stage`, o botão `.exp` se ancora em `.cut`, a 12px do canto. Nunca passa da largura do arquivo.
- **`.plain`**: movimento só de texto, leve. Sem cartão: linha `--pline` em cima, 28px de respiro, duas colunas (`1fr 1.3fr`; número e título à esquerda, parágrafo à direita). Abaixo de 680px do contêiner, uma coluna. O parágrafo usa o estilo de `.mvt header p`.
- **`.text`**: o cartão verde publicado, uma vez por página.
- Larguras de referência: abertura 1162px em 1440 e 338px em 390 (`padding-inline:18px` na abertura do BV); coluna da história 870px e 338px.
- Classe da abertura: `.panel.ink.open`. Sem carga preguiçosa só nela.
- Legenda `.cap` sempre depois da imagem.

## Banco BV

Arquivos: 7, cerca de 370 KB.

| Lugar | Bloco | Imagem |
| --- | --- | --- |
| Abertura | uma `.cut` inteira | `bv-ecossistema.webp` |
| Capítulo 03 | só texto; remover a figura, que subiu para a abertura | |
| M.01 | `.plain` | |
| M.02 | `.full.wide`, sem `.stage`: duas fotos lado a lado, vão de 12px, raio 20px | `bv-workshop-mesa.webp`, `bv-workshop-janela.webp` |
| M.03, M.04 | `.plain` | |
| M.05 | `.text` | |
| M.06 | `.full.wide` com `.stage.s-tint`, respiro de 24px (12px no celular) e vão de 16px | linha 1: `bv-jornada-futura.webp`; linha 2: `bv-produto-concierge.webp` e `bv-roadmap-horizontes.webp` |
| Capítulo 05 | foto única no lugar da figura `.team` atual, raio 20px | `bv-time-e-cliente.webp` |

- M.06, linha 2: mesma altura para as duas, com `grid-template-columns:.747fr 1.269fr`. Abaixo de 680px do contêiner, as três empilham em 100% da largura.
- M.02 no celular: as fotos continuam lado a lado, com vão de 8px. A ampliação mostra cada uma inteira.
- `.stage` do M.06: anular a faixa horizontal que `.full .stage` ganha no celular e o `margin-top` de `.shot+.shot`.

| Ordem na ampliação | Arquivo | Dimensões | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| 0 | `bv-ecossistema.webp` | 2306x1778 | 1162 | 338 |
| 1 | `bv-workshop-mesa.webp` | 860x1074 | 429 | 165 |
| 2 | `bv-workshop-janela.webp` | 860x1074 | 429 | 165 |
| 3 | `bv-jornada-futura.webp` | 1100x736 | 822 | 314 |
| 4 | `bv-produto-concierge.webp` | 1100x1472 | 299 | 314 |
| 5 | `bv-roadmap-horizontes.webp` | 1100x867 | 507 | 314 |
| 6 | `bv-time-e-cliente.webp` | 1100x736 | 870 | 338 |

Fotos: escrita do quadro, dos papéis e dos crachás apagada. Nenhuma pessoa foi alterada.

### Textos

| Uso | PT | EN |
| --- | --- | --- |
| `aria-label` da abertura | Imagem do projeto | Project image |
| Legenda da abertura e da ampliação 0 | Exemplo de visão de ecossistema do BV, da consideração ao pós-venda | Já existe |
| Legenda M.02 e ampliações 1 e 2 | Time trabalhando junto com o cliente em workshops | Já existe |
| Legenda M.06 | Alguns artefatos que desenvolvemos: horizontes, jornada e visão de produto. | Já existe |
| Nota ao lado da legenda M.06 e texto das ampliações 3 a 5 | Texto desfocado para preservar a estratégia do cliente. | Text blurred to protect the client's strategy. |
| Legenda do capítulo 05 e ampliação 6 | Trabalhando junto com o cliente. | Já existe |
| Título ampliação 0 | Ecossistema | Ecosystem |
| Título ampliações 1 e 2 | Workshop | Workshop |
| Título ampliação 3 | Jornada futura | Future journey |
| Título ampliação 4 | Visão de produto | Product vision |
| Título ampliação 5 | Roadmap por horizontes | Roadmap by horizon |
| Título ampliação 6 | Time e cliente | Team and client |
| `alt` 0 | Mapa do ecossistema em três etapas: consideração e aquisição, ativação e conversão, pós-venda. Concierge, Melhor cotação, Área do cliente e Fideliza BV conectados por dados | Ecosystem map in three stages: consideration and acquisition, activation and conversion, post-sale. Concierge, Best quote, Customer area and Fideliza BV connected by data |
| `alt` 1 | Pessoas trabalhando em volta de uma mesa com post-its, com um quadro branco ao fundo | People working around a table with sticky notes, with a whiteboard behind them |
| `alt` 2 | Grupo conversando diante de uma janela com cartazes e post-its | Group talking in front of a window with posters and sticky notes |
| `alt` 3 | Jornada futura do cliente, da pesquisa à quitação do financiamento, em sete momentos | Future customer journey, from research to paying off the loan, in seven moments |
| `alt` 4 | Detalhamento do produto Concierge por fase: experimentos, H1, H2 e H3 | Concierge product breakdown by phase: experiments, H1, H2 and H3 |
| `alt` 5 | Roadmap com os objetivos e cinco produtos distribuídos em três horizontes | Roadmap with the goals and five products spread across three horizons |
| `alt` 6 | Foto do grupo reunido em frente a uma parede azul | Photo of the group gathered in front of a blue wall |

## GetNinjas

Arquivos: 9, cerca de 780 KB. Nenhuma tela se repete na página.

| Lugar | Bloco | Imagem |
| --- | --- | --- |
| Abertura | três telas inteiras, na ordem do fluxo | `getninjas-tela-vitrine-inicio.webp`, `getninjas-tela-descricao.webp`, `getninjas-tela-valores.webp` |
| Capítulo 03 | só texto; remover `.cphones` | |
| M.01 | `.plain` | |
| M.02 | `.full.wide` com `.stage.s-ink`: dois mapas empilhados, vão de 16px, respiro 0 | `getninjas-mapa-hoje.webp`, `getninjas-mapa-proposta.webp` |
| M.03 | `.full.wide`, sem `.stage`: dois fluxos empilhados, vão de 16px, borda de 1px `--pline` | `getninjas-fluxo-eletricista.webp` (recorte), `getninjas-fluxos-categorias.webp` |
| M.04 | `.plain` | |
| M.05 | `.full` com `.stage.s-green`, igual ao M.01 do Santander Way | `getninjas-tela-vitrine-progresso.webp`, `getninjas-tela-negociacao.webp` |
| M.06 | `.text` | |

- **Abertura:** três colunas de 300px, centralizadas, vão de 56px; a do meio desce 40px. Até 900px, a mesma faixa horizontal do `.mosaic`, com telas inteiras e sem recorte. Rótulo `.tl` embaixo de cada uma.
- **Aparelho:** já está na imagem, com cantos transparentes. Nas cinco telas, `border-radius:0`, sem fundo branco. Trocar o `box-shadow` por `filter:drop-shadow(0 0 1px rgba(236,244,238,.35)) drop-shadow(0 30px 40px rgba(0,0,0,.4))`; o primeiro valor separa a moldura preta do fundo escuro. Vale também na ampliação.
- **Mapas:** o fundo da imagem é `--ink` (`#0F1512`). Usar `.s-ink` sem o grão, para não aparecer a emenda. Manter 8px de respiro em cima e embaixo.
- **Recorte do fluxo do eletricista:** o arquivo inteiro teria texto de 4px no bloco. O `.cut` começa no canto superior esquerdo e mostra etapas inteiras, também no computador. A ampliação mostra as dez.
  - Contêiner acima de 560px, etapas 01 a 05: `aspect-ratio:1013/587`; `img{width:202.2%;max-width:none}`.
  - Até 560px, etapas 01 a 03: `aspect-ratio:611/587`; `img{width:335.2%;max-width:none}`.

| Ordem na ampliação | Arquivo | Dimensões | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| 0 | `getninjas-tela-vitrine-inicio.webp` | 1218x2580 | 300 | 284 |
| 1 | `getninjas-tela-descricao.webp` | 1218x2580 | 300 | 284 |
| 2 | `getninjas-tela-valores.webp` | 1218x2580 | 300 | 284 |
| 3 | `getninjas-mapa-hoje.webp` | 1888x1040 | 870 | 338 |
| 4 | `getninjas-mapa-proposta.webp` | 1888x1040 | 870 | 338 |
| 5 | `getninjas-fluxo-eletricista.webp` | 2048x587 | 870, recorte | 338, recorte |
| 6 | `getninjas-fluxos-categorias.webp` | 2029x2048 | 870 | 338 |
| 7 | `getninjas-tela-vitrine-progresso.webp` | 1218x2580 | 320 | 280 |
| 8 | `getninjas-tela-negociacao.webp` | 1218x2580 | 320 | 280 |

### Textos

As legendas das telas são as atuais, e todas já existem no `EN`. O `alt` descreve a tela.

| Uso | PT | EN |
| --- | --- | --- |
| `aria-label` da abertura | Telas do protótipo | Prototype screens |
| Rótulo e título 0 | Vitrine | Storefront |
| Rótulo e título 1 | Descrição | Description |
| Rótulo e título 2 | Valores | Pricing |
| Título 3 | Mapa de hoje | Today's map |
| Título 4 | Mapa da proposta | Proposed map |
| Título 5 | Fluxo do eletricista | Electrician flow |
| Título 6 | Fluxos por categoria | Flows by category |
| Título 7 | Progresso | Progress |
| Título 8 | Negociação | Negotiation |
| Legenda da abertura | Criação do anúncio no protótipo: vitrine, descrição e valores. | Creating a listing in the prototype: storefront, description and pricing. |
| Ampliação 0 | Criação do anúncio: a vitrine do profissional, montada em qualquer ordem. | Já existe |
| Ampliação 1 | Descrição do serviço, com sugestões do que os clientes procuram. | Já existe |
| Ampliação 2 | Valores, com a faixa de preço da região para ancorar a cobrança. | Já existe |
| Legenda M.02, ampliações 3 e 4 | Mapeamento do ecossistema: da jornada atual (as is) às estruturas que precisariam existir (to be). | Já existe |
| Legenda M.03, ampliações 5 e 6 | Fluxos compostos por módulos para diferentes categorias de serviço. | Já existe |
| Legenda M.05, primeira linha, e ampliação 7 | O progresso fica salvo e a vitrine mostra o anúncio tomando forma. | Já existe |
| Legenda M.05, segunda linha, e ampliação 8 | Negociação conversacional, com a GetNinjas mediando valor, prazo e materiais. | Já existe |
| `alt` 0 | Tela Monte sua vitrine, com quatro itens a preencher e nenhum concluído | Build your storefront screen, with four items to fill in and none completed |
| `alt` 1 | Tela Apresente seu serviço, com título, descrição e sugestões de termos | Present your service screen, with title, description and suggested terms |
| `alt` 2 | Tela Como você cobra, com valor fixo de R$ 120 e a faixa de preço da região | How do you charge screen, with a fixed price of R$ 120 and the regional price range |
| `alt` 3 | Mapa das estruturas atuais do cliente, da plataforma e do profissional, com o retorno do profissional fora da plataforma | Map of the current client, platform and professional structures, with the professional replying outside the platform |
| `alt` 4 | Mapa da proposta, com 16 estruturas novas e a transação dentro da plataforma | Map of the proposal, with 16 new structures and the transaction inside the platform |
| `alt` 5 | Fluxo de instalação para eletricista, com sete etapas de criação da oferta e três de negociação | Installation flow for electricians, with seven offer creation steps and three negotiation steps |
| `alt` 6 | Onze fluxos de serviço em sete categorias, montados com os mesmos módulos | Eleven service flows across seven categories, built from the same modules |
| `alt` 7 | Tela Falta pouco, com dois dos quatro itens da vitrine concluídos | Almost there screen, with two of the four storefront items completed |
| `alt` 8 | Tela de abertura da negociação, com os três passos: detalhes e fotos, valor aprovado, materiais e total | Negotiation intro screen, with three steps: details and photos, approved price, materials and total |

## Ampliação

Telas de celular: como no Santander Way. As demais (horizontais, `fluxos-categorias`, `produto-concierge` e fotos) usam a variação abaixo.

- **Disposição:** uma coluna. Legenda embaixo da imagem no computador e acima no celular. A imagem usa a largura livre, até a largura do arquivo. Se não couber na altura, o slide rola na vertical.
- **Quando mostrar "Aproximar":** se a imagem aparece com menos de 60% da largura do arquivo. Nunca nas telas de celular nem nas fotos.
- **Botão:** pílula de 48px de altura, com ícone de lupa e o texto "Aproximar". Mesmo fundo e hover de `.lbb`. Fica no centro da barra de baixo no celular, entre as setas; no computador, embaixo no centro, a 24px da borda. Não cobre a legenda: reservar 84px embaixo do slide.
- **Aproximada:** a imagem vai para 100% da largura do arquivo, limitada a 1400px no celular. Rola nos dois eixos dentro da área entre as barras, começando no canto superior esquerdo, onde está o título. A legenda some, o raio vira 0 e o texto do botão vira "Afastar", com lupa de menos.
- **Gesto:** aproximada, o arrasto só rola a imagem e a troca por deslize fica desligada. Botões e setas do teclado trocam de imagem e voltam ao tamanho ajustado. Ao trocar, fechar ou afastar, a rolagem zera.
- **Foco:** continua no botão depois do clique; o botão entra na volta do Tab. Esc fecha a ampliação inteira.
- **Movimento:** troca de tamanho sem animação.

| Uso | PT | EN |
| --- | --- | --- |
| Botão | Aproximar | Zoom in |
| Botão | Afastar | Zoom out |
| Texto oculto dos links | Ampliar imagem | Enlarge image |
| `aria-label` da ampliação | Imagens ampliadas | Enlarged images |
| `aria-label` | Imagem anterior | Previous image |
| `aria-label` | Próxima imagem | Next image |
| `aria-label` | Fechar | Close |

Conteúdo das imagens fica em português também na versão em inglês.
