# QA

## Rodada 1, 2027-01-01: aprovado

Testado no Chromium (Playwright), com servidor local e hosts externos bloqueados, lado a lado com a `origin/main`.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Os três textos batem com a spec em português e inglês, na abertura da página, com `#pt` e trocando o idioma nos botões (EN, PT, EN). O resto do parágrafo do "Sobre" é igual ao da `main`. |
| CA2 | passou | Nos sete itens da linha do tempo, inclusive Flutter, só o cargo e o texto da SKY diferem da `main`, nos dois idiomas. "6 anos" e os demais números não mudaram; a SKY continua em 2019 a 2020. |
| CA3 | passou | Em 1440, 768 e 390px, nos dois idiomas, sem rolagem horizontal nem texto fora da borda dos painéis. Nas capturas do parágrafo e do item da SKY, as quebras são naturais e o cargo cabe em uma linha. |

### Falhas

Nenhuma.

### Problemas que já existiam

Nenhum na área alterada. O console mostra dois erros 404 no servidor local, em igual número na `main`; a origem não foi investigada.

### Não testado e por quê

- Resto da página, páginas de `cases/`, acessibilidade e desempenho: fora do escopo, a mudança é só de texto em `index.html`.
- Outros navegadores e produção.
