# QA

## Rodada 2, 2026-12-29: aprovado

Escopo: CA8, texto do cartão da Plots. Cópia de trabalho comparada com a `main` já com o PR 59 (91660e1), no Chromium, em 1440, 768, 390 e 360px, em português e inglês.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA8 | passou | "Até 4h" em português e "Up to 4h" em inglês, em uma linha e sem corte, com a frase atual logo abaixo. A troca de idioma funciona nos dois sentidos com o painel aberto, e também com ele fechado e ao reabrir |
| Regressão | passou | Os outros 14 cartões têm o mesmo conteúdo e as mesmas medidas da versão anterior, nas 8 combinações. O cartão da Plots manteve altura e botão alinhado. Nenhum erro novo no console |

### Falhas

Nenhuma.

### Não testado e por quê

- Safari, Firefox e aparelho físico: só o Chromium foi usado.
- Setas, fechamento e links não foram repetidos: passaram na rodada 1 e o código deles não mudou.

## Rodada 1, 2026-12-29: aprovado

Testado no Chromium com as fontes reais do site, em 1440, 768, 390 e 360px, português e inglês, nas três categorias (24 combinações), comparando com a versão anterior de `index.html`.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Os 15 cartões mostram a frase `kl` da própria história logo abaixo do número, no bloco "Resultado". 13px, entrelinha 19,5px, cor `--on2` |
| CA2 | passou | As 15 frases em inglês, inclusive Avanade e Flutter. Trocar o idioma com a página aberta funciona nos dois sentidos, com o painel aberto ou fechado. Nenhum texto em português no cartão em inglês |
| CA3 | passou | Nenhuma das 15 frases termina com ponto, nos dois idiomas |
| CA4 | passou | Nenhum texto cortado ou fora do cartão nas 24 combinações. Todos os botões ficam visíveis e clicáveis ao rolar |
| CA5 | passou | Diferença de altura entre cartões da mesma categoria: 0px. Função e botão alinhados embaixo: 0px |
| CA6 | passou | Contraste da frase: 9,05:1 |
| CA7 | passou | Setas até o fim e de volta, pontos e contador corretos. Abre e fecha por X, fundo, Esc e arraste, e o foco volta ao cartão da categoria. Os 15 links abrem a história certa. Nenhum erro novo no console |

Também passaram: deslizar com o dedo em 390px, teclado com foco visível nos botões, `prefers-reduced-motion` (sem transição, setas funcionando) e a grade de categorias, igual à anterior.

### Falhas

Nenhuma bloqueante, alta ou média.

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | No celular o cartão ficou mais alto. Em 390x844, em inglês, as categorias 1 e 2 cabiam sem rolar e agora pedem 29px e 9px de rolagem (46px e 9px em português). O botão continua alcançável. Consequência esperada da spec | product-manager, para ciência |
| baixa | Com alturas iguais, cartões de texto curto têm um vazio no meio, e a linha de "Resultado" começa em alturas diferentes entre vizinhos (19,5px em 1440, até 55,5px em 360). A spec só pede função e botão alinhados | product-manager, para ciência |

### Problemas que já existiam

- Média: com o painel aberto, o Tab depois do último cartão sai do diálogo e vai para as abas de conteúdo, atrás dele. Igual na versão anterior.

### Não testado e por quê

- Safari, Firefox e aparelho físico: só o Chromium foi usado.
- Eventos do Clarity: script bloqueado no teste.
