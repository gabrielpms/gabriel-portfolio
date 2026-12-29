# Frase do resultado nos cartões de histórias

**Pedido do Gabriel:** "Quero", em resposta à sugestão de incluir, nos cartões da página inicial, a frase que explica cada número.

## Problema e objetivo

Ao abrir uma categoria na seção "histórias reais", cada cartão mostra só o número do resultado ("−83%", "28", "4h"). Quem compara as histórias não sabe o que ele mede sem abrir cada uma. Com a frase, o resultado se explica no próprio cartão.

## Escopo

- Inclui: os 15 cartões das três categorias (painel `#czsheet` de `index.html`), em português e inglês.
- Não inclui: os cartões de categoria, as páginas de `cases/`, mudança nos números.

## Comportamento

- Logo abaixo do número, dentro do bloco "Resultado", aparece a frase do campo `kl` da história.
- A frase é texto de apoio: 13px, entrelinha 1.5, cor `--on2`. O número continua como está.
- Os cartões de uma categoria ficam com a mesma altura, com função e botão alinhados embaixo, já que as frases têm tamanhos diferentes.
- No celular o cartão mantém a largura atual e a frase quebra em quantas linhas precisar, sem corte.

## Conteúdo

As frases e as traduções já existem em `CZ` e `EN`, com duas correções:

| História | Ajuste |
| --- | --- |
| Avanade | Falta a tradução. Incluir em `EN`: "designers alocados em projetos estratégicos para clientes como XP, Ambev, Natura e Hapvida" → "designers staffed on strategic projects for clients like XP, Ambev, Natura and Hapvida" (mesmo texto da página da história) |
| Flutter · Cadastro e acesso | Tirar o ponto final, para ficar igual às outras 14: "nos chamados sobre recuperação de senha, com mais cadastros concluídos e mais depósitos" → "in password recovery tickets, with more completed sign-ups and more deposits" |

## Critérios de aceite

- [x] CA1: os 15 cartões mostram, abaixo do número, a frase `kl` da própria história.
- [x] CA2: em inglês, as 15 frases aparecem em inglês, inclusive ao trocar o idioma com a página já aberta.
- [x] CA3: nenhuma frase termina com ponto final.
- [x] CA4: em 1440, 768, 390 e 360px, nenhum texto de cartão é cortado ou passa da borda, e todo botão "Ler a história" é alcançável.
- [x] CA5: os cartões de uma mesma categoria têm a mesma altura e os botões ficam alinhados.
- [x] CA6: contraste da frase de pelo menos 4,5:1.
- [x] CA7: carrossel (setas, pontos, contador), abrir, fechar e links seguem funcionando, sem erro novo no console.
- [x] CA8: o número do cartão da Plots é "Até 4h" em português e "Up to 4h" em inglês, com a frase atual abaixo.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | ajuste em componente existente |
| frontend | sim | `index.html` |
| backend | não | |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

Hipótese: mais cliques em "Ler a história" a partir dos cartões, a observar no Clarity.

## Decisões e suposições

- O PR 56 (vídeo na mesma seção) está aberto e altera a primeira linha do dicionário `EN`. Para não criar conflito, as entradas novas entram na linha do `EN` que já traz os textos da Avanade, e a primeira linha não é tocada. A chave antiga da Flutter, com ponto, fica lá sem uso.
- Os números e as frases foram conferidos com as páginas das histórias. A página da Plots diz "até 4 horas por tema", e o cartão dizia "4h". O Gabriel escolheu "Até 4h" em 2026-12-29.
