# Novo padrão visual em Volkswagen e Involves

**Pedido do Gabriel:** levar o padrão publicado para Volkswagen e Involves.

## Problema e objetivo

As cinco páginas ainda usam o formato antigo: imagens pequenas, tardias e dentro de acordeão. Todas as imagens são capturas de cerca de 1100 a 1550px, várias cortadas no meio de um cartão ou de uma frase. O objetivo é o mesmo das rodadas anteriores: as imagens conduzem a história e podem ser lidas.

## Escopo

- Inclui: `cases/volkswagen.html`, `cases/involves.html`, `cases/involves-design-system.html`, `cases/involves-ferramentas-continuas.html`, `cases/involves-ferramentas-rapidas.html` e as imagens dessas páginas.
- Não inclui: outras histórias, `index.html`, números ou afirmações novas.

## Padrão

O publicado em `cases/banco-bv.html`, `cases/getninjas.html`, `cases/flutter.html` e `cases/flutter-cadastro-acesso.html`, com os mesmos nomes de classe, CSS e JS. Referência escrita: `design.md` de `2026-12-26-visualizacao-historias`, `design-bv-getninjas.md` e `design-flutter.md` de `2026-12-26-historias-bv-getninjas-flutter`.

## Imagens por história

| História | Imagem atual | Tratamento |
| --- | --- | --- |
| Volkswagen | central multimídia | recriar textos e ícones em alta; reaproveitar da captura o que é foto ou ilustração |
| Volkswagen | app VW, duas telas | recriar em alta e separar em duas imagens; terminar em um limite natural da tela |
| Volkswagen | jornadas das personas | textos em alta, só com colunas completas; retirar os QR codes, que levam a protótipos do cliente |
| Involves | maturidade e roadmap | recriar só a maturidade; o roadmap está cortado na fonte |
| Involves | PDI manual | recriar sem comentários do editor, foto, nome nem qualquer dado que identifique a pessoa |
| Involves e uso contínuo | dashboard do chapter | uma única imagem recriada, usada nas duas páginas |
| Design system | componentes | recriar em alta, sem o rótulo do editor e sem cartões vazios |
| Uso contínuo | journey mapper e Jungle | recriar em alta |
| Uso rápido | lista de ferramentas, Critic companion, Discovery planner e OKR companion | recriar em alta; na tela do Critic companion, a captura analisada fica com os dados ilegíveis |

Imagem recriada mantém textos, valores, cores e hierarquia da fonte. Nada é inventado: trecho cortado ou ilegível sai do quadro e é relatado. As fontes não entram no repositório.

## Critérios de aceite, em cada uma das cinco páginas

- [ ] CA1: a primeira imagem aparece antes do capítulo 01, em 1440px e 390px.
- [ ] CA2: todos os movimentos estão visíveis sem clique, e toda imagem fica junto do texto que ela comprova. Movimento sem imagem tem tratamento só de texto.
- [ ] CA3: tela de celular tem pelo menos 280px de largura em 1440px e 240px em 390px, com arquivo de pelo menos o dobro. Imagem horizontal ocupa a largura do bloco e nunca é ampliada acima do arquivo.
- [ ] CA4: nenhuma imagem com elemento do editor, corte no meio de palavra, QR code, nome ou dado de liderado. O nome do Gabriel e as personas fictícias podem aparecer.
- [ ] CA5: a ampliação funciona por mouse, teclado e toque, com foco preso e devolvido, e "Aproximar" nas imagens horizontais.
- [ ] CA6: textos novos, `alt` e `aria-label` em português e inglês; nenhum texto de interface em português na versão em inglês, incluindo o rótulo "História" e o título da aba.
- [ ] CA7: sem rolagem horizontal da página nem conteúdo cortado em 1440, 768, 390 e 360px.
- [ ] CA8: WebP com `width` e `height`, carga preguiçosa fora da abertura, até 900 KB por página.
- [ ] CA9: índice, progresso, idioma e próxima história funcionam.
- [ ] CA10: textos dos capítulos e números iguais aos da `main`. Legenda só muda quando citar algo que saiu da imagem.
- [ ] CA11: sem JavaScript ou com movimento reduzido, tudo fica visível.
- [ ] CA12: imagem recriada confere com a fonte em textos, valores e estrutura.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | sim | Imagens e composição de cada página |
| frontend | sim | As cinco páginas |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: profundidade de rolagem e cliques nas ampliações, antes e depois.

## Decisões e suposições

- "Involves" inclui as quatro histórias da Involves no site.
- Não há protótipo: o padrão já está publicado. A prévia para o Gabriel é a própria página.
- As apresentações encontradas sobre esses projetos são confidenciais ou da empresa. Não foram usadas: tudo parte das imagens que já estão no site.
