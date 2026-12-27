# Novo padrão visual em Wine e Zé Delivery

**Pedido do Gabriel:** levar o padrão publicado a Wine e Zé Delivery.

## Problema e objetivo

As duas páginas ainda usam o formato antigo: imagens pequenas, tardias e dentro de acordeão. O checkout e a área do cliente da Wine têm menos de 900px, e o framework do Zé Delivery, menos de 1000px. O objetivo é o das rodadas anteriores: as imagens conduzem a história e podem ser lidas.

## Escopo

- Inclui: `cases/wine.html`, `cases/ze-delivery.html` e as imagens dessas páginas.
- Não inclui: Avanade, Co-ops e Plots; `index.html`; números ou afirmações novas.

## Padrão

O publicado em `cases/flutter.html` e `cases/volkswagen.html`, com os mesmos nomes de classe, CSS e JS. Referência escrita: `design.md` de `2026-12-26-visualizacao-historias` e os documentos de design de `2026-12-26-historias-volkswagen-involves`.

## Imagens por história

| História | Imagem atual | Tratamento |
| --- | --- | --- |
| Wine | página de produto | recriar textos, ícones e formas em alta; a garrafa vem da captura; terminar em um limite natural, sem o pedaço de garrafa no rodapé |
| Wine | ficha técnica | recriar em alta; a taça vem da captura |
| Wine | checkout | recriar em alta; endereço fictício no lugar do trecho desfocado; valores fictícios coerentes; sem o selo de segurança com data |
| Wine | área do cliente | recriar em alta; número do pedido, datas e valor fictícios; terminar em um limite natural, sem cartões cortados |
| Zé Delivery | framework | recriar em alta, sem o sublinhado do corretor; é a única imagem e a página precisa funcionar com ela na abertura e em detalhe no M.04 |

Imagem recriada mantém textos, cores e hierarquia da fonte. Nada é inventado além dos dados fictícios acima: trecho cortado ou ilegível sai do quadro e é relatado. As fontes não entram no repositório.

## Critérios de aceite, em cada uma das duas páginas

- [ ] CA1: a primeira imagem aparece antes do capítulo 01, em 1440px e 390px.
- [ ] CA2: todos os movimentos estão visíveis sem clique, e toda imagem fica junto do texto que ela comprova. Movimento sem imagem tem tratamento só de texto.
- [ ] CA3: tela de celular tem pelo menos 280px de largura em 1440px e 240px em 390px, com arquivo de pelo menos o dobro. Imagem horizontal ocupa a largura do bloco e nunca é ampliada acima do arquivo.
- [ ] CA4: nenhuma imagem com elemento do editor, sublinhado de corretor, corte no meio de palavra ou de cartão, endereço, número de pedido, data ou valor de compra reais. A foto e o primeiro nome do Gabriel podem aparecer.
- [ ] CA5: a ampliação funciona por mouse, teclado e toque, com foco preso e devolvido, e "Aproximar" nas imagens horizontais.
- [ ] CA6: textos novos, `alt` e `aria-label` em português e inglês; nenhum texto de interface em português na versão em inglês, incluindo o rótulo "História" e o título da aba.
- [ ] CA7: sem rolagem horizontal da página nem conteúdo cortado em 1440, 768, 390 e 360px.
- [ ] CA8: WebP com `width` e `height`, carga preguiçosa fora da abertura, até 900 KB por página.
- [ ] CA9: índice, progresso, idioma e próxima história funcionam.
- [ ] CA10: textos dos capítulos e números iguais aos da `main`. Legenda só muda quando citar algo que saiu da imagem.
- [ ] CA11: sem JavaScript ou com movimento reduzido, tudo fica visível.
- [ ] CA12: imagem recriada confere com a fonte em textos, valores e estrutura, exceto os dados trocados por fictícios, que ficam coerentes entre si (subtotal, entrega e total).

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | sim | Imagens e composição de cada página |
| frontend | sim | As duas páginas |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: profundidade de rolagem e cliques nas ampliações, antes e depois.

## Decisões e suposições

- Não há protótipo: o padrão já está publicado. A prévia para o Gabriel é a própria página.
- Os preços do produto na loja são preços públicos de vitrine e ficam como estão. Os valores do checkout e do pedido são de compra e viram fictícios.
- Material confidencial do cliente não é usado.
- M.01, M.02 e M.03 do Zé Delivery não têm imagem e recebem tratamento de texto. Nenhuma ilustração é inventada para eles.
