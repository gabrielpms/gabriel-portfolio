# Novo padrão visual em Avanade e Plots

**Pedido do Gabriel:** levar o padrão publicado a Avanade e Plots.

## Problema e objetivo

As duas páginas ainda usam o formato antigo. A Avanade tem um diagrama de 1200px, com uma legenda de cinco linhas. A Plots tem uma montagem de seis peças de campanha numa imagem só, dentro do acordeão, com cada peça em cerca de 475px. O objetivo é o das rodadas anteriores: as imagens conduzem a história e podem ser lidas.

## Escopo

- Inclui: `cases/avanade.html`, `cases/plots.html` e as imagens dessas páginas.
- Não inclui: Co-ops, `index.html`, números ou afirmações novas.

## Padrão

O publicado em `cases/flutter.html`, `cases/wine.html` e `cases/ze-delivery.html`, com os mesmos nomes de classe, CSS e JS. Referência escrita: `design.md` de `2026-12-26-visualizacao-historias` e de `2026-12-27-historias-wine-ze-delivery`.

## Imagens por história

| História | Imagem atual | Tratamento |
| --- | --- | --- |
| Avanade | diagrama das quatro frentes | refazer em alta com as fontes e cores do site; é a única imagem e a página precisa funcionar com ela na abertura, e em detalhe no movimento que ela comprova |
| Plots | montagem de seis peças | separar em seis imagens; textos, marca e formas em alta; as fotos vêm da captura, no tamanho em que ficam nítidas; três na abertura e três no M.02, sem repetir |

Imagem recriada mantém textos, cores e hierarquia da fonte. Nada é inventado: trecho cortado ou ilegível sai do quadro e é relatado. As fontes não entram no repositório.

## Critérios de aceite, em cada uma das duas páginas

- [ ] CA1: a primeira imagem aparece antes do capítulo 01, em 1440px e 390px.
- [ ] CA2: todos os movimentos estão visíveis sem clique, e toda imagem fica junto do texto que ela comprova. Movimento sem imagem tem tratamento só de texto.
- [ ] CA3: peça vertical tem pelo menos 280px de largura em 1440px e 240px em 390px, com arquivo de pelo menos o dobro. Imagem horizontal ocupa a largura do bloco. Nenhuma é ampliada acima do arquivo.
- [ ] CA4: nenhuma imagem com elemento do editor, corte no meio de palavra ou de peça. Os rostos são os da fonte, sem retoque nem geração.
- [ ] CA5: a ampliação funciona por mouse, teclado e toque, com foco preso e devolvido, e "Aproximar" nas imagens horizontais.
- [ ] CA6: textos novos, `alt` e `aria-label` em português e inglês; nenhum texto de interface em português na versão em inglês, incluindo o rótulo "História" e o título da aba.
- [ ] CA7: sem rolagem horizontal da página nem conteúdo cortado em 1440, 768, 390 e 360px.
- [ ] CA8: WebP com `width` e `height`, carga preguiçosa fora da abertura, até 900 KB por página.
- [ ] CA9: índice, progresso, idioma e próxima história funcionam.
- [ ] CA10: textos dos capítulos e números iguais aos da `main`. Só muda a legenda do diagrama da Avanade, que hoje repete o texto alternativo inteiro e passa a uma frase curta com as mesmas informações; o texto completo continua no `alt`.
- [ ] CA11: sem JavaScript ou com movimento reduzido, tudo fica visível.
- [ ] CA12: imagem recriada confere com a fonte em textos, valores, cores e estrutura.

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
- As pessoas nas peças da Plots já aparecem hoje no site, em material de campanha. Ficam como estão, sem nome novo no `alt` além do que está escrito na peça.
- Movimentos sem imagem recebem tratamento de texto. Nenhuma ilustração é inventada para eles.
- A página da Plots fala em lançamento previsto para abril de 2026, data que já passou. O texto não muda nesta iniciativa; o Gabriel será avisado.
