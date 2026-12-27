# Design: Wine e Zé Delivery

Base: `cases/flutter.html` e `cases/volkswagen.html` publicados, com as mesmas classes, CSS, JS e ampliação. Aqui está só o que muda. Os textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página. Não há componente nem token novo.

Todas as imagens são horizontais: na ampliação usam `.lbs.flat`, com "Aproximar". A primeira de cada página vai em `.panel.ink.open`, sem `loading="lazy"`; as demais, com carga preguiçosa. Os recortes usam as variáveis `--iw --x --y --w --h`, na unidade indicada em cada página. Nenhum recorte corta palavra.

## `wine.html`

O capítulo 03 perde a figura `.cfig`, que sobe para a abertura. Recortes em metade do arquivo.

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.open`, `.tile.solo`, `.cut.part` | escuro | `wine-pagina-de-produto.webp` | 1210 402 116 407 673 (nome, avaliação e garrafa) |
| M.01 Reestruturação da loja | `.full.wide` | `.s-tint` | `wine-ficha-tecnica.webp` | 1293 738 56 482 464 (notas e taça) |
| M.02 Novo checkout | `.full.wide` | `.s-green` | `wine-checkout.webp` | 1194 813 90 378 676 (resumo com taxas, cupom e total) |
| M.03 Nova área do cliente | `.full.wide` | `.s-tint` | `wine-area-do-cliente.webp` | 1223 10 130 278 520 (perfil e menu, até "Gerenciar assinatura") |
| M.04 Recomendação de produtos | `.text` | verde | sem imagem | |

No M.03, o celular mostra o menu, que sustenta o texto sobre arquitetura e assinaturas. O acompanhamento do pedido, citado na legenda, ficaria com letras de 7px e aparece na ampliação.

| `data-shot` | Rótulo e título PT / EN | Legenda PT (todas já existem no `EN`) | `alt` PT | `alt` EN |
| --- | --- | --- | --- | --- |
| 0 | Página de produto / Product page | Nova página de produto da Wine.com.br. | Página do vinho Parede Caiada Tinto, com comentário do sommelier, avaliação, preço para sócio e não sócio e botão de adicionar | Parede Caiada Tinto wine page, with the sommelier's comment, rating, member and non-member prices and an add button |
| 1 | Ficha técnica / Technical sheet | Ficha técnica do vinho, pensada para quem está começando. | Ficha técnica com uva, região, teor alcoólico, temperatura de serviço e harmonização, e uma taça que explica olfato, visual e gosto | Technical sheet with grape, region, alcohol content, serving temperature and pairing, and a glass that explains smell, look and taste |
| 2 | Checkout | Novo checkout. | Etapa de endereço do checkout, com o resumo ao lado: prazo, subtotal, taxa de entrega, cupom e total | Checkout address step, with the summary alongside: delivery time, subtotal, delivery fee, coupon and total |
| 3 | Área do cliente / Customer area | Área do cliente com foco no acompanhamento do pedido. | Área do cliente com o menu da conta e o último pedido em quatro etapas, do pedido realizado à entrega | Customer area with the account menu and the latest order in four steps, from order placed to delivery |

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `wine-pagina-de-produto.webp` | 2420x1578 | 118 KB | 1162 | 338, recorte |
| `wine-ficha-tecnica.webp` | 2586x1342 | 92 KB | 813 | 314, recorte |
| `wine-checkout.webp` | 2388x1542 | 104 KB | 813 | 314, recorte |
| `wine-area-do-cliente.webp` | 2446x1546 | 104 KB | 813 | 314, recorte |

Total da página: 418 KB.

## `ze-delivery.html`

Uma imagem só, usada inteira na abertura e recortada no M.04. As duas usam `data-shot="0"`, e a ampliação tem um item: sem contador e sem botões de anterior e próxima. Recortes em 1/2,5 do arquivo (996x566).

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.open`, `.tile.solo`, `.cut.part` | escuro | `ze-framework-experimentacao.webp`, inteira | 996 201 132 397 434 (Planejamento) |
| M.01 Kick-off e escopo | `.plain` | | sem imagem | |
| M.02 Concorrentes e maturidade de mercado | `.plain` | | sem imagem | |
| M.03 Benchmarking técnico de ferramentas | `.plain` | | sem imagem | |
| M.04 Processo e framework de planejamento | `.full.wide`, `.cut.part.trecho` | `.s-tint` | a mesma, recortada | 996 603 132 393 434 (Projeção e Pós) |

No computador, o M.04 mostra Contexto e Planejamento: `--dx:0;--dy:132;--dw:597;--dh:434`. O recorte `.trecho` já está publicado em `involves-ferramentas-continuas.html`; copie de lá o CSS:

```css
@media (min-width:561px){
  .cut.trecho{aspect-ratio:var(--dw)/var(--dh)}
  .shot .cut.trecho img{position:absolute;max-width:none;width:calc(var(--iw)/var(--dw)*100%);left:calc(var(--dx)/var(--dw)*-100%);top:calc(var(--dy)/var(--dh)*-100%)}
}
```

| Uso | PT | EN |
| --- | --- | --- |
| Rótulo e título da ampliação | Framework de planejamento | Planning framework |
| Legenda, na abertura, no M.04 e na ampliação | Framework: contexto, planejamento, projeção e pós. | Já existe |
| `alt` da abertura e da ampliação | Framework com um exemplo prático no topo e quatro etapas: contexto, planejamento, projeção e pós, cada uma com as perguntas a responder | Framework with a practical example at the top and four stages: context, planning, projection and follow-up, each with the questions to answer |
| `alt` do M.04 | Detalhe do framework: na etapa de planejamento, as perguntas sobre hipótese, validação, custo e esforço | Framework detail: in the planning stage, the questions about hypothesis, validation, cost and effort |

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `ze-framework-experimentacao.webp` | 2490x1415 | 141 KB | 1162, e 813 recortada | 338 e 314, recortes |

## Outros textos, nas duas páginas

| Uso | PT | EN |
| --- | --- | --- |
| Nota da abertura, Wine | Telas em português. | Screens in Portuguese. |
| Nota da abertura, Zé Delivery | Imagem em português. | Image in Portuguese. |
| `aria-label` da abertura, Wine | Página de produto | Product page |
| `aria-label` da abertura, Zé Delivery | Framework de planejamento | Planning framework |
| Navegação | História | Story |
| Título da aba, Zé Delivery | História Zé Delivery | Zé Delivery Story |
| Rótulo do cabeçalho, Wine | História 07 · E-commerce | Story 07 · E-commerce |
| Rótulo do cabeçalho, Zé Delivery | História 08 · Delivery | Story 08 · Delivery |
| Texto oculto dos links | Ampliar imagem | Enlarge image |
| `aria-label` da ampliação | Imagens ampliadas | Enlarged images |
| `aria-label` | Imagem anterior / Próxima imagem / Fechar | Previous image / Next image / Close |
| Botão | Aproximar / Afastar | Zoom in / Zoom out |

Foco, hover, teclado e movimento reduzido: iguais aos publicados.

## Fidelidade das imagens recriadas

- **Fontes:** Lato na Wine e Titillium Web em "em casa", no logotipo; Inter e Bitter no framework. Cada linha tem a largura da original.
- **Da captura:** garrafa, taça e foto do Gabriel, só ampliadas. Logotipo, ícones, sacola, bandeira e formas coloridas foram redesenhados.
- **Cores da Wine:** as da captura original, mais vivas que as da imagem publicada antes.
- **Foto no topo:** na captura maior, ela não carregou. Entrou a mesma foto do perfil, como aparece na versão publicada.
- **Página de produto:** saiu o pedaço de garrafa cortado no rodapé.
- **Checkout, dados fictícios:** endereço, subtotal de R$ 50,00, entrega de R$ 10,00 e total de R$ 60,00. Do nome ficou só "Gabriel". Saiu o selo de segurança com data.
- **Área do cliente, dados fictícios:** pedido 12345678, datas de janeiro de 2020 e total de R$ 100,00. Saíram "Atividades mais frequentes", com cartões cortados, e o item do menu cortado depois de "Presentes". A tela termina na divisória do menu.
- **Framework:** saiu o sublinhado do corretor em "Custo & esforço".
- **Textos mantidos como na fonte:** "Portugal.Um" sem espaço; entrega em "até 9 dias úteis" de um lado e "8 dias" do outro; "Practical example of the recommendation" e outros termos em inglês; "Produto novo" maior que a própria moldura.
