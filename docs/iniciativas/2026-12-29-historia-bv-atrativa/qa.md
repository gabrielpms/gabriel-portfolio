# QA

## Rodada 1, 2026-12-29: aprovado

Testado no Chromium (Playwright), com servidor local que resolve URLs sem `.html`, contra `origin/main`. Fontes reais carregadas.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A troca automática ocorreu uma única vez; sair e voltar à cena não a repetiu. Mouse, toque, Enter e Espaço trocam o estado, com `aria-pressed` e texto em `aria-live` corretos. Clicar em "Antes" antes da troca a cancela. Sete cliques em sequência terminam no estado certo. Quadros intermediários sem sobreposição de textos |
| CA2 | passou | Os quatro produtos respondem a mouse e teclado em 1440 e a toque em 390. As 14 ligações do original existem, sem nenhuma a mais, nas versões de desktop e celular, com setas no mesmo sentido. O que acende, a etapa e o texto do quadro conferem para cada produto |
| CA3 | passou | As fases dos cinco produtos conferem com a tabela da spec e com `bv-roadmap-horizontes.webp`. H1, H2 e H3 acendem em sequência |
| CA4 | passou | Menor texto: 12,8px em 390 e 12px em 360, nos dois idiomas. Nenhum texto passa da borda do próprio elemento, conferido por medida e nas capturas |
| CA5 | passou | Comparação automática dos textos, em português e inglês: nada da `main` foi removido ou alterado. Os textos a mais são rótulos |
| CA6 | passou | As sete imagens abrem por teclado na ordem 1 a 7, em 1440 e 390. Seta avança, Esc fecha e o foco volta ao link de origem. "Aproximar" funciona no mapa em 1440 e nas quatro imagens com texto em 390; nas outras o botão não aparece, porque já estão perto do tamanho do arquivo |
| CA7 | passou | Só nomes próprios e "Workshop" são iguais nos dois idiomas. Trocar o idioma com a abertura e o mapa em uso atualizou tudo, inclusive a descrição e o quadro do produto |
| CA8 | passou | Movimento reduzido: abre em "Depois" e troca sem animação. Sem JavaScript: "Depois", mapa, os quatro quadros e o roadmap visíveis, sem controles inúteis |
| CA9 | passou | Sem rolagem horizontal nem elemento fora da tela em 1440, 1024, 901, 900, 768, 700, 390 e 360, nos dois idiomas |
| CA10 | passou | Menor contraste medido nos textos novos: 5,26:1 (itens da Área do cliente escolhida). Foco com contorno de 2px, visível na abertura e no mapa. O quadro fixo do celular não cobre o produto em foco |
| CA11 | passou | Nenhuma biblioteca externa. Transições de `transform`, `opacity` e `stroke-dashoffset`; nenhuma animação em execução depois das entradas |
| CA12 | passou | Os sete itens do índice, a barra e o rótulo de progresso, o idioma e a próxima história (Involves) funcionam. Nenhum erro de console causado pela página |

**Regressão:** pela página inicial, a categoria abre a lista e "Ler a história" do BV abre a página em nova aba, em 1440 e 390; "← Portfólio" volta. Saltos de layout durante a rolagem: 0,013.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | No celular, a primeira etapa do mapa ("Consideração / Aquisição") tem os cantos da direita retos e as outras duas têm todos arredondados. Ver em 390px. `.et:first-of-type{border-radius:12px 0 0 12px}`, do desktop, prevalece sobre o raio de 14px do celular | frontend |
| baixa | No quadro do produto, o "·" fica sozinho no fim da linha quando a lista quebra. Ver Concierge em 390px | frontend |

### Problemas que já existiam

Nenhum encontrado nos trechos testados.

### Não testado e por quê

- Safari e Firefox, e aparelhos reais: só havia Chromium. Conferir no iPhone a cena da abertura e o quadro fixo do mapa.
- Leitor de tela real: foram conferidos só os atributos e os textos anunciados.
- Clarity e métricas da Vercel: bloqueado de propósito e indisponível no servidor local.
