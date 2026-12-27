# QA

## Rodada 1, 2026-12-27: aprovado, com três ressalvas baixas

Testado no navegador (Chromium, Playwright) em 1440, 1000, 860, 768, 600, 390 e 360px, e em 844x390 na ampliação, em português e inglês, sobre o commit `c136f85`.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A abertura vem antes do capítulo 01 em todas as larguras. Em 1440px começa em 816px na Avanade e 887px na Plots; em 390px, perto de 610px. |
| CA2 | passou | 4 movimentos na Avanade e 3 na Plots visíveis sem clique. Imagem só no M.03 da Avanade e no M.02 da Plots, junto do texto; os demais são só texto. |
| CA3 | passou | Peças da Plots: 300 e 320px em 1440px; 296 e 241px em 390px; arquivo de 952px. Avanade: 1161px na abertura e recorte de 813px no M.03, a largura útil do bloco. "Aproximar" chega a 3000px, o tamanho do arquivo. |
| CA4 | passou | As sete imagens comparadas lado a lado e por diferença de pixels com as fontes. Sem elemento do editor nem corte de palavra. Nos retratos a diferença é só de nitidez nas bordas: mesmas feições, sem retoque. |
| CA5 | passou | Mouse, Enter e toque abrem o item certo; foco preso com Tab e Shift+Tab e devolvido à origem; fecha com Esc, botão e clique fora. Avanade: um item, sem contador nem setas, "Aproximar" e "Afastar" funcionam. Plots: seis itens, setas e contador em ciclo. Em 844x390 a imagem passa da altura e rola, como nas páginas publicadas. |
| CA6 | passou | Nenhum texto, `alt` ou `aria-label` em português na versão em inglês. Abas: "Avanade Story" e "Plots Story". As traduções que já existiam não mudaram. |
| CA7 | passou | Sem rolagem horizontal. Resultados sem corte, quebra, sobreposição nem fileira incompleta de 360 a 1440px, a cada 12px, nos dois idiomas. Na Plots em 390 e 360px, a faixa desliza até a última peça, inteira. |
| CA8 | passou | WebP com `width` e `height`; carga preguiçosa fora da abertura; 81 KB na Avanade e 273 KB na Plots. |
| CA9 | passou | Índice, progresso até o fim, troca de idioma e próxima história (Volkswagen e Coops) funcionam. |
| CA10 | passou | Texto comparado com o da `origin/main`: capítulos e números iguais. Mudou a legenda da Avanade e entraram os rótulos da abertura e da ampliação. |
| CA11 | passou | Sem JavaScript e com movimento reduzido, nada fica oculto nem deslocado. |
| CA12 | passou | Avanade: textos, números, cores, posições e pontos acesos (1 a 3, 4 a 6, 7 a 9 e 10 a 12) iguais. Plots: textos, símbolo, azul e formas conferem; ver a ressalva sobre o letreiro. |

**Código compartilhado:** o primeiro `<style>` e os scripts, fora o dicionário `EN`, são idênticos aos de `cases/flutter.html`.

**Regressão:** `index.html` e as 15 páginas de `cases/` sem imagem nem link interno quebrado, sem erro de script e sem rolagem horizontal em 1440px. Nada no site aponta para as duas imagens removidas.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | O letreiro PLOTS foi traçado de uma captura de cerca de 20px. Ampliado, tem cantos e a curva do S um pouco diferentes da fonte, que não permite conferir melhor. Vale trocar pelo vetor original da marca, se o Gabriel tiver. Aparece em três peças. | designer |
| baixa | Tipografia próxima, não idêntica, nos títulos e textos das peças da Plots; "LANÇAMENTO" perdeu a união entre N e T que existe na fonte. Leitura e hierarquia iguais. | designer |
| baixa | No M.03 da Avanade em 390px, a legenda fala das quatro frentes e de 12 designers, mas o recorte mostra só a frente 03 e as 4 cerimônias. A imagem inteira abre no toque. | designer |

### Problemas que já existiam

- A Plots ainda anuncia lançamento previsto para abril de 2026, data que já passou (fora do escopo, registrado na `spec.md`).
- O título da aba de `cases/coops.html` fica em português ("História Coops") na versão em inglês (página fora do escopo).
- Os textos de apoio do diagrama da Avanade têm contraste baixo, igual à fonte. O `alt` traz a informação.

### Não testado e por quê

- Clarity e Vercel Insights: sem rede ou inexistentes no ambiente local.
- Aparelho real, Safari e Firefox: só Chromium, com toque emulado. A faixa foi testada por rolagem, não por arrasto do dedo.
