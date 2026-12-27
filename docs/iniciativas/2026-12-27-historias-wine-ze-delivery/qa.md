# QA

## Rodada 1, 2026-12-27: aprovado com ressalvas

Testado no Chromium em 1440, 1000, 860, 768, 600, 390 e 360px e em 844x390, em português e inglês.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A abertura vem logo depois do cabeçalho e antes do capítulo 01. A imagem começa em 816px (Wine) e 887px (Zé Delivery) em 1440px, e em 609px nas duas em 390px. |
| CA2 | passou | Os quatro movimentos de cada página estão visíveis sem clique, com a imagem junto do texto. M.04 da Wine e M.01 a M.03 do Zé Delivery são só texto. |
| CA3 | passou | Imagens com 1161px na abertura e 813px nos movimentos em 1440px; recortes de 338px e 314px em 390px. Os arquivos têm de 2388 a 2586px. Nenhuma passa da largura do arquivo, nem com "Aproximar". |
| CA4 | passou | As cinco imagens foram lidas inteiras: endereço, pedido, datas e valores de compra são fictícios. Sem elemento do editor, sublinhado, metadados ou corte de palavra ou cartão. A busca pelos dados reais em páginas, documentos e mensagens de commit não achou nada. |
| CA5 | passou | Mouse, teclado e toque abrem e fecham; o foco fica preso e volta ao link de origem; "Aproximar" funciona nas cinco imagens e em 844x390. No Zé Delivery há uma imagem, sem contador nem anterior e próxima. |
| CA6 | passou | Título da aba, rótulo "Story", `alt` e `aria-label` traduzidos. Na versão em inglês não sobrou português na interface. |
| CA7 | passou | Sem rolagem horizontal. No bloco de resultados, medido de 360 a 1440px a cada 12px nos dois idiomas, nenhuma letra cortada ou sobreposta e nenhuma fileira incompleta. |
| CA8 | passou | WebP com dimensões, carga preguiçosa fora da abertura. Wine soma 410 KB e Zé Delivery, 138 KB. Saltos de layout abaixo de 0,07. |
| CA9 | passou | Índice, progresso, troca de idioma e próxima história funcionam. |
| CA10 | passou | Comparação automática com a `main`: só há acréscimos (rótulos, notas e textos da ampliação). A legenda da página de produto mudou de lugar. Nenhuma tradução foi alterada ou removida. |
| CA11 | passou | Sem JavaScript e com movimento reduzido, tudo aparece e nada fica deslocado. |
| CA12 | passou | Textos, valores e estrutura conferem com as fontes. Checkout: 50,00 + 10,00 = 60,00, com a mesma entrega dos dois lados. Área do cliente: as datas seguem a ordem das etapas e a entrega se repete no texto. |

CSS e JavaScript compartilhados são idênticos aos de `cases/flutter.html`; as diferenças ficam no bloco "só desta página" e no dicionário `EN`.

Regressão: `index.html` e as 15 páginas de `cases/` sem imagem quebrada, âncora perdida ou erro novo no console. Os 68 links internos respondem. Nenhuma referência às cinco imagens removidas.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | Em 1440x900, a legenda da ampliação fica abaixo da área visível em três imagens da Wine (página de produto, checkout e área do cliente) e tem a base cortada no Zé Delivery. Rolando, aparece. Vem do padrão compartilhado; aqui pesa mais porque as imagens são mais altas. | frontend |
| baixa | No Zé Delivery, abrir a ampliação em 1440px, focar "Aproximar" e alargar a janela para 2560px: o botão some e o foco se perde, porque iria para "Próxima", que está oculta. Esc continua fechando. | frontend |
| baixa | Em 390px, a letra pequena dos recortes da ficha técnica e do framework fica entre 8 e 10px. A ampliação com "Aproximar" resolve. | designer |
| baixa | Em 390px, o recorte do M.03 da Wine mostra o menu, mas a legenda fala do acompanhamento do pedido. O do M.04 do Zé Delivery mostra só o planejamento, e a legenda cita as quatro etapas. Decisão registrada no design para a Wine. | designer |
| baixa | Em 768px, o cifrão de "R$ 1 mi" fica a cerca de 4px do rótulo "Resultado principal". Não encosta. | frontend |

### Problemas que já existiam

- Nenhum que afete estas páginas.

### Não testado e por quê

- Clarity: a rede do ambiente bloqueia o serviço.
- Safari, Firefox e aparelho físico: só havia Chromium; o toque foi simulado.
- Leitor de tela: conferidos apenas nomes acessíveis, foco e textos alternativos.

## Ajuste depois da rodada

- `ze-delivery`, 390px: os recortes da abertura e do M.04 foram trocados entre si, para a história não abrir pelas últimas etapas do framework. Conferido pelo PM em 390px, sem nova rodada do QA.
- As cinco falhas baixas ficam registradas.
