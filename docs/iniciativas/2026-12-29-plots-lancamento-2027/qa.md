# QA

## Rodada 1, 2026-12-29: aprovado

Testado no Chromium em `/cases/plots`, `#pt` e `#en`, a 1440, 768, 390 e 360px, com movimento reduzido.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Nenhum "2026" no texto visível, nos atributos, no título ou nas metas, nos dois idiomas, nem no código da página. |
| CA2 | passou | Capítulo 01: "com lançamento previsto para 2027." e "planned to launch in 2027.". Resultado principal: "2027" nos dois idiomas. |
| CA3 | passou | "2027" em uma linha, dentro do cartão, sem encostar na legenda e sem rolagem lateral nas 8 combinações. Capturas em português a 1440 e 390px conferidas a olho. |
| CA4 | passou | O diff só troca a data em três linhas: a frase, o resultado e as duas entradas correspondentes do dicionário `EN`. |

### Falhas

Nenhuma.

### Problemas que já existiam

Nenhum observado neste escopo.

### Não testado e por quê

- Scripts de métricas (Vercel Insights e Clarity): não carregam no ambiente local. Foram os únicos erros de console.
- Restante da página, teclado, contraste e outros navegadores: fora do escopo deste teste rápido; o diff não altera estilo nem comportamento.
