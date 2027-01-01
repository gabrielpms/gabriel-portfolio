# QA

## Rodada 2, 2027-01-01: aprovado

Só a posição mudou: o painel passou a ser o último bloco, depois de "Próxima história". Testado no Chromium o que a posição pode afetar, nas 15 histórias, em comparação com a `main`. Clarity, LinkedIn e Vercel foram simulados.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Nas 15, a ordem é "Aprendizados", "Próxima história", contato. O commit só moveu linhas, e a marcação do painel é idêntica nas 15 páginas. |
| CA2 | passou | O Tab segue a ordem visual: "Próxima história", LinkedIn, e-mail, fim da página; Shift+Tab faz o caminho inverso. LinkedIn e cópia funcionam por clique e teclado, inclusive com a cópia recusada ou sem suporte. |
| CA3 | passou | A troca de idioma durante "E-mail copiado" e "Selecionado: Ctrl+C" traduz o botão, que volta ao texto inicial no idioma certo. |
| CA4 | passou | 120 combinações (1440, 768, 390 e 360px, PT e EN), rolando até o fim com a animação ligada: painel inteiro na tela, totalmente visível, sem corte nem rolagem lateral. Capturas vistas em banco-bv nas oito combinações, coops em 390px e plots em 360px. |
| CA5 | passou | Foco visível em `--gd`. Com movimento reduzido, o painel já aparece visível, sem deslocamento nem transição. Contraste não medido de novo: as cores não mudaram desde a rodada 1. |
| CA6 | passou | Índice, rótulos, ampliação de imagens e posição dos demais painéis iguais aos da `main`. A barra chega a 100% no fim da página, com o rótulo ainda em "Aprendizados". O destino da "Próxima história" não mudou e responde. |
| CA7 | passou | `historia_fim`, `historia_email`, `historia_linkedin` e `proxima_*` disparam uma vez por ação, e `historia_fim` não se repete ao rolar de volta. |

Nenhum erro de console.

### Falhas

Nenhuma.

### Problemas que já existiam

Nenhum encontrado neste escopo.

### Não testado e por quê

- Chegada dos eventos ao painel do Clarity: rede externa bloqueada. Conferir depois da publicação.
- Linha em serifada com a Instrument Serif: a fonte externa não carregou, e as capturas usam a fonte substituta.
- Safari, Firefox e leitor de tela real: não disponíveis no ambiente.
- Página inicial: fora desta rodada, porque não mudou desde a rodada 1.

## Rodada 1, 2027-01-01: aprovado

Testado no Chromium, comparando a branch com a `main` nas 15 histórias e na página inicial. Clarity, LinkedIn e Vercel foram simulados.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Marcação, estilo e script idênticos nas 15 páginas; painel sempre entre "Aprendizados" e "Próxima história", com o mesmo espaço dos outros painéis. |
| CA2 | passou | Nas 15: LinkedIn abre em nova aba por clique, botão do meio e Enter; e-mail copia por clique e Espaço. Com a cópia recusada ou sem suporte, o endereço é selecionado e Ctrl+C copia de fato. |
| CA3 | passou | Textos iguais aos da spec nos dois idiomas. A troca de idioma durante "E-mail copiado" e "Selecionado: Ctrl+C" traduz o botão, e ele volta ao texto inicial no idioma certo. Clicar de novo reinicia os 2,2 s. |
| CA4 | passou | 120 combinações (15 histórias, 1440, 768, 390 e 360px, PT e EN) sem corte nem rolagem lateral. Capturas vistas em banco-bv e coops, também em 320, 600, 761 e 820px. O painel não muda de tamanho ao copiar. |
| CA5 | passou | Contraste: 6,47 nos textos de apoio e no e-mail, 15,78 no título, 6,58 e 17,85 nos botões. Foco em `--gd`. Com movimento reduzido, sem deslocamento nem transição. |
| CA6 | passou | Índice, rótulo e barra de progresso, destino da "Próxima história" e ampliação de imagens iguais aos da `main` nas 15. Posição e estilo dos demais elementos não mudaram. |
| CA7 | passou | `historia_linkedin` e `historia_email` disparam uma vez por ação. Os eventos anteriores, os das histórias e os da página inicial, são iguais aos da `main`, sem repetição. |

Também conferido: nenhum `id` repetido, nenhuma colisão com `.btn`, `.cta`, `.acts` ou `.mail`, dicionário `EN` só com as 7 entradas novas, nenhum erro de console e nenhuma página carregando `medicao-v1.js` (o nome só aparece na documentação).

### Falhas

Nenhuma.

### Problemas que já existiam

Nenhum encontrado neste escopo.

### Não testado e por quê

- Chegada dos eventos ao painel do Clarity: rede externa bloqueada. Conferir depois da publicação.
- Linha em serifada com a Instrument Serif: a fonte externa não carregou, e as capturas usam a fonte substituta.
- Safari, Firefox e leitor de tela real: não disponíveis no ambiente. Do aviso de cópia, foi conferido apenas o texto na região `status`.
