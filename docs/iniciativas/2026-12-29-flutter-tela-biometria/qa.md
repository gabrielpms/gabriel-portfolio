# QA

## Rodada 1, 2026-12-29: aprovado com ressalvas

Cópia de trabalho comparada com `origin/main` (a010681). Testado no Chromium em 1440, 768, 390 e 360px, em português e inglês.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | 1125x2504, 42 KB. Tela "Encontramos sua conta" reconhecível sob o overlay. Componente nítido e centralizado: ocupa de x 328 a 796 e de y 1019 a 1485. Só o texto "Face ID" foi acrescentado. |
| CA2 | passou | Tela com 320px em 1440px e 282px em 390px. Nas capturas de M.03, M.04 e M.05 juntos, os três se distinguem: M.03 em bloco verde-claro inteiro, M.04 no papel com verde-claro só no palco, M.05 em verde-escuro. |
| CA3 | passou | As nove chamadas abrem a tela certa, com clique em 1440px e toque simulado em 390px. Contador "5 / 5" na biometria. Setas do teclado e botões trocam a tela e dão a volta (5 para 1). Enter abre, Tab fica preso, Esc fecha e o foco volta à origem. |
| CA4 | passou | Legenda, `alt` e título iguais à tabela da spec nos dois idiomas, também ao trocar o idioma pelo botão. Comparação de todos os textos com a `main`: só mudam os previstos. |
| CA5 | passou | Sem rolagem horizontal, corte ou sobreposição nas quatro larguras e nos dois idiomas. |
| CA6 | passou | Sem erro novo no console. `index.html` e `cases/flutter.html` só mudam na nota. |
| CA7 | passou | 4,85/5 e 4.85/5 nos resultados de `cases/flutter.html`; "4,85 de 5" e "4.85 out of 5" na segunda pergunta da página inicial, vista aberta em 1440, 768 e 390px. Nenhum 4,18 ou 4.18 nas páginas. |

Também conferidos: links internos, foco visível no M.04, nome acessível e movimento reduzido (nenhum bloco oculto).

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | O Gabriel falou em "minha nota com o time"; a página da Flutter diz "índice de satisfação do time". São medidas que podem ser diferentes. O rótulo já existia e a spec só pedia o número. Reproduzir: ver o cartão "Satisfação" em `/cases/flutter`. Sugestão: confirmar o rótulo com o Gabriel. | product-manager |
| baixa | O símbolo do Face ID foi redesenhado de memória, sem arquivo oficial para comparar (registrado em `design.md`). A olho, é reconhecível e coerente com o iOS. | designer |

### Problemas que já existiam

- Na página inicial em inglês, o `aria-label` do retrato continua em português.

### Não testado e por quê

- Fidelidade do Face ID ao original da Apple: não há referência oficial no repositório.
- Ampliação em 768 e 360px, e arraste com o dedo entre as telas: testados só clique e toque em 1440 e 390px.
- Fonte serifada, Clarity e Vercel Insights: externos, indisponíveis no teste local.
- Safari, Firefox, aparelho físico e leitor de tela: não disponíveis.
- Produção: esta iniciativa ainda não foi publicada.
