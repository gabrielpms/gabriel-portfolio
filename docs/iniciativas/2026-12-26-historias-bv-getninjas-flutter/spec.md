# Novo padrão visual em Banco BV, GetNinjas e Flutter

**Pedido do Gabriel:** depois do teste aprovado no Santander Way, começar por BV, GetNinjas e Flutter.

## Problema e objetivo

As quatro páginas têm o mesmo problema do Santander Way: imagens pequenas, tardias, dentro de acordeão e, em vários casos, ampliadas acima do tamanho real. No BV, a imagem dos artefatos é uma captura com as alças de seleção do editor. Na GetNinjas, as mesmas telas aparecem duas vezes. O objetivo é que as imagens conduzam cada história, com qualidade para serem lidas.

## Escopo

- Inclui: `cases/banco-bv.html`, `cases/getninjas.html`, `cases/flutter.html`, `cases/flutter-cadastro-acesso.html` e as imagens dessas páginas.
- Não inclui: outras histórias, `index.html`, números ou afirmações novas.

## Padrão

Reaproveitar o que está publicado em `cases/santander.html`, descrito em `docs/iniciativas/2026-12-26-visualizacao-historias/design.md`: abertura visual depois do cabeçalho, movimentos sempre abertos, ampliação, dados do cabeçalho em duas colunas no celular e grade de resultados corrigida. Mesmos nomes de classe e mesmo comportamento.

Ampliação de imagem horizontal, que o Santander Way não tinha: abre ajustada à largura disponível, até o tamanho do arquivo. Quando isso a deixa pequena para ler, no celular, um botão "Aproximar" mostra a imagem maior com rolagem nos dois eixos, e "Afastar" volta. Aproximada, o gesto rola a imagem; a troca de imagem fica nos botões e setas.

## Imagens por história

| História | Imagens | Tratamento |
| --- | --- | --- |
| Banco BV | mapa do ecossistema | recriar em alta, com o mesmo conteúdo |
| Banco BV | detalhamento de produto, jornada e roadmap | três imagens limpas, separadas. Publicar com no máximo 1100px de largura, de modo que só títulos sejam legíveis: o texto corrido é estratégia do cliente |
| Banco BV | três fotos de trabalho com o cliente | fotos originais, sem a moldura vermelha |
| GetNinjas | cinco telas do protótipo que já estão na página | recriar em alta, fiéis às telas, sem repetição entre os capítulos |
| GetNinjas | mapa hoje e proposta | versões legíveis do mesmo mapeamento |
| GetNinjas | fluxo de uma categoria e fluxos por categoria | versões legíveis dos mesmos fluxos |
| Flutter, gestão do time | maturidade e próximos ciclos | recriar em alta, com o mesmo conteúdo |
| Flutter, gestão do time | pulso, jornada mapeada e PDI | pulso como está; jornada sem a linha cortada; PDI com os dados de liderados cobertos |
| Flutter, cadastro e acesso | CPF, conta encontrada, primeiro depósito e confirmação de identidade | recriar em alta, separar CPF e conta em duas imagens |

Imagem recriada mantém textos, valores, cores e hierarquia da fonte. Nada é inventado; trecho ilegível na fonte é apontado, não preenchido. As fontes não entram no repositório.

## Critérios de aceite, em cada uma das quatro páginas

- [ ] CA1: a primeira imagem aparece antes do capítulo 01, em 1440px e 390px.
- [ ] CA2: todos os movimentos estão visíveis sem clique, e toda imagem fica junto do texto que ela comprova. Movimento sem imagem tem tratamento só de texto.
- [ ] CA3: tela de celular tem pelo menos 280px de largura em 1440px e 240px em 390px, com arquivo de pelo menos o dobro. Imagem horizontal ocupa a largura do bloco e nunca é ampliada acima do arquivo.
- [ ] CA4: nenhuma imagem com alça de seleção, moldura do editor, corte no meio de palavra ou nome de liderado. No BV, o texto corrido dos três artefatos não é legível.
- [ ] CA5: a ampliação funciona por mouse, teclado e toque, sempre maior que na página quando houver espaço, com o foco preso e devolvido. "Aproximar" funciona nas imagens horizontais.
- [ ] CA6: textos novos, `alt` e `aria-label` em português e inglês; nenhum texto de interface em português na versão em inglês, incluindo o rótulo "História" e o título da aba.
- [ ] CA7: sem rolagem horizontal da página nem conteúdo cortado em 1440, 768, 390 e 360px.
- [ ] CA8: WebP com `width` e `height`, carga preguiçosa fora da abertura, até 900 KB por página.
- [ ] CA9: índice, progresso, idioma e próxima história funcionam.
- [ ] CA10: textos dos capítulos e números iguais aos da `main`.
- [ ] CA11: sem JavaScript ou com movimento reduzido, tudo fica visível.
- [ ] CA12: imagem recriada confere com a fonte em textos, valores e estrutura.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | sim | Imagens e composição de cada página em `design.md` |
| frontend | sim | As quatro páginas |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: profundidade de rolagem e cliques nas ampliações, antes e depois.

## Decisões e suposições

- "Flutter" inclui as duas histórias da Flutter no site.
- Não há protótipo: o padrão já foi aprovado e publicado. A prévia para o Gabriel é a própria página.
- Só entram imagens que já estavam na página ou versões melhores do mesmo material. Outros slides das apresentações não são usados, porque parte deles é confidencial.
- Próximos ciclos passa do M.02 para o M.01 da Flutter, cujo texto fala dos horizontes.
- Erros de escrita que estão nas fontes ("Frição", "óculos escuro", "às etapa de") foram mantidos nas imagens recriadas até o Gabriel decidir.
