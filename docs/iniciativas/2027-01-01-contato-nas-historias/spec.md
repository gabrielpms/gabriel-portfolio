# Contato no fim das histórias

**Pedido do Gabriel:** "Quero", à sugestão de colocar LinkedIn e e-mail no fim de cada história, com medição de uso.

## Problema e objetivo

Quem abre uma história por link direto termina a leitura sem nenhum jeito de falar com o Gabriel: só há "← Portfólio" e "Próxima história". O contato passa a estar ali, no momento de maior interesse.

## Escopo

- Inclui: um painel de contato nas 15 páginas de `cases/` e dois eventos no Clarity.
- Não inclui: formulário, mudança no contato da página inicial, na "Próxima história" ou na sequência das histórias.

## Comportamento

- Painel novo como último bloco da página, depois de "Próxima história" (verde), por isso claro: `section.panel.paper`, classe `cta`, sem `id` de capítulo nem `data-l`, para não entrar no índice nem na barra de progresso.
- Compacto: respiro vertical menor que o de uma seção de capítulo (referência `clamp(44px,5vw,72px)`). Em telas largas, título à esquerda e botões à direita; até 760px, tudo empilhado e alinhado à esquerda, como a "Próxima história", com os dois botões cabendo em 360px de largura.
- Botão principal abre o LinkedIn em nova aba (`rel="noopener"`). Botão secundário copia o e-mail e mostra "E-mail copiado" por 2,2 s, com aviso para leitor de tela. Se a cópia falhar, o endereço é selecionado e o botão mostra "Selecionado: Ctrl+C", como na inicial.
- O e-mail fica visível e selecionável, abaixo dos botões.
- Botões reaproveitam a forma do `.btn` da inicial, com cores para fundo claro (principal em `--gd` com texto claro; secundário com borda `--pline` e texto `--pink`). Contraste AA em todos os textos, inclusive o e-mail (usar `--pi2`, não `--pi3`). Foco com contorno em `--gd`.

## Conteúdo

| Português | Inglês |
| --- | --- |
| a história completa | the full story |
| rende um café. | is worth a coffee. |
| Me chame para conversar sobre este projeto ou sobre o seu desafio. | Get in touch to talk about this project or your own challenge. |
| Falar no LinkedIn ↗ | Talk on LinkedIn ↗ |
| Copiar e-mail | Copy email |
| E-mail copiado | Email copied |
| Selecionado: Ctrl+C | Selected: Ctrl+C |

LinkedIn e e-mail são os mesmos da página inicial, que já são públicos.

## Medição

`assets/js/medicao-v2.js` substitui `medicao-v1.js` (cache de um ano impede alterar o antigo) nas 16 páginas. Igual ao anterior, mais dois eventos nas histórias: `historia_linkedin` e `historia_email`. A página mostra no Clarity de qual história veio. O comentário do topo passa a citar a v3 como próximo nome.

## Critérios de aceite

- [x] CA1: o painel aparece nas 15 histórias, na posição descrita, com marcação, estilo e texto idênticos.
- [x] CA2: LinkedIn e e-mail funcionam por clique e por teclado, inclusive quando a cópia falha.
- [x] CA3: textos certos em português e inglês, inclusive o do botão depois de copiar e a troca de idioma com ele nesse estado.
- [x] CA4: sem corte nem rolagem lateral em 1440, 768, 390 e 360px.
- [x] CA5: contraste AA, foco visível e movimento reduzido respeitado.
- [x] CA6: índice de capítulos, barra de progresso e "Próxima história" iguais a antes.
- [x] CA7: `historia_linkedin` e `historia_email` disparam uma vez por ação; os demais eventos seguem iguais.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | reaproveita componentes existentes; a imagem vai ao Gabriel antes da publicação |
| frontend | sim | painel nas 15 páginas e `medicao-v2.js` |
| backend | não | |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

Sessões com `historia_linkedin` ou `historia_email` no Clarity, comparadas às com `historia_fim`.

## Decisões e suposições

- O texto retoma o convite da página inicial ("História completa, vamos marcar um café"). É proposta nossa; o Gabriel pode trocar.
- O PR 64 altera `cases/plots.html` em outros trechos; quem for publicado depois atualiza com a `main`.
- 2027-01-01: o Gabriel pediu o convite como último bloco da página. Antes ele ficava entre "Aprendizados" e "Próxima história".
