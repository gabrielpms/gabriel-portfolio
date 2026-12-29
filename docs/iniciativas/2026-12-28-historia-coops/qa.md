# QA

## Rodada 3, 2026-12-28: aprovado com ressalvas

Seção "Rodada 3: a plataforma completa", com as mudanças ainda sem commit. Testado no Chromium em 1440, 768, 390 e 360px, em português e inglês. As 18 imagens foram abertas uma a uma.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA3 (novo) | passou | As 18 telas inteiras, com o menu do topo, nas quatro larguras: proporção igual à do arquivo e nenhum painel cortando. Nenhuma passa do tamanho do arquivo. Textos legíveis na ampliação; "Aproximar" mostra a tela com 2000px em 1440px e 1400px em 768 e 390px. |
| CA8 (novo) | passou | 1.412 KB no total e 183 KB na abertura. `width` e `height` conferem. De início só carregam as três telas da abertura. Saltos de layout de 0,003. |
| CA13 | passou | As três áreas aparecem antes do capítulo 01 (de 876 a 2612px em 1440px; de 656 a 1709px em 390px). |
| CA14 | passou | Nenhuma referência aos seis arquivos antigos, que saíram de `assets/img/`. Sem CSS ou HTML de recorte na página. |
| CA1, CA2 | passou | Abertura antes do capítulo 01; cada tela no movimento que ela comprova; tudo visível sem clique. |
| CA4 | passou | Pessoas, empresa, produtos e números fictícios nas 18 telas e nos `alt`. |
| CA5 | passou | As 18 abrem a imagem certa, com clique em 1440px e toque simulado em 768 e 390px. Esc fecha e o foco volta à origem. Enter, setas e foco preso conferidos em uma tela. |
| CA6 | passou | Títulos, legendas e `alt` com par em `EN`, naturais e fiéis às telas. Nada em português fora dos nomes próprios. Nenhuma das 164 chaves está sem uso. |
| CA7 | passou | Sem rolagem horizontal nem texto cortado nas quatro larguras e nos dois idiomas. Grades de duas colunas em 1440 e 768px e de uma em 390 e 360px. |
| CA9, CA10, CA11 | passou | Índice, progresso, idioma e próxima história funcionam. Nenhum nome antigo. Nada oculto sem JavaScript ou com movimento reduzido. |

Regressão: nenhum HTML do site cita imagem que não existe. `plots.html` e `santander.html` sem imagem quebrada nos dois idiomas; `index.html` sem erro ou rolagem horizontal.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | Mesa da iniciativa: a legenda diz "O pedido no centro, com as cartas de contexto em volta", mas a carta do pedido está no alto, à esquerda. Reproduzir: abrir a tela 11. Sugestão: "O pedido e as cartas de contexto na mesma mesa.", com o par em inglês. | product-manager (texto), frontend |
| baixa | Gestão de time: a legenda fala em squad e skill principal "de cada pessoa", mas a carta da manager está sem squad e sem skill. Reproduzir: abrir a tela 1. | product-manager |
| baixa | Iniciativas: a legenda diz "cada uma com o seu momento", mas a terceira carta traz "Momento · a identificar". Reproduzir: abrir a tela 2. | product-manager |

### Observações

- Em 1440px, as dez telas de 1600px não mostram "Aproximar", porque já abrem com 1240px. É a regra do padrão publicado (o botão aparece abaixo de 75% do arquivo), e o texto é legível.
- Em 390px, o texto dentro das telas não é legível na página, só na ampliação. É a regra desta rodada.
- A tela do momento mostra a frase do produto "As cartas de resposta são modelos prontos". A página não atribui essas cartas ao agente.

### Não testado e por quê

- Cartão da Coops na página inicial: `index.html` não mudou desde a rodada 1, quando ele foi conferido.
- Clarity: sem rede externa.
- Safari, Firefox, aparelho físico e leitor de tela: não disponíveis.

## Rodada 2, 2026-12-28: aprovado com ressalvas

Só o que mudou no commit efd0ed4, com repetição dos testes da página da Coops em 1440, 1000, 768, 600, 390 e 360px, nos dois idiomas.

| Item | Resultado | O que foi observado |
| --- | --- | --- |
| Abertura | corrigido | `coops-pessoa.webp` mostra os seis decks da legenda. O recorte em 1440, 768 e 390px não corta palavra nem carta. |
| M.03 | corrigido | A mesa traz "Fluxo ou protótipo" com quatro telas anexadas e o contador em 07. Recorte limpo em 1440 e 768px; em 390px, duas cartas inteiras e legíveis. |
| M.04 | corrigido | "Com a mesa montada e as telas anexadas" confere com o produto e com a mesa do M.03. |
| M.01 | corrigido | Autoavaliação de skills e registro de entregas são ações da própria pessoa no produto. |
| Inglês (CA6) | passou | Textos novos e `alt` da mesa com par em `EN`, naturais e fiéis. Nenhuma chave antiga sobrou. |
| Ampliação (CA5) | passou | Seis imagens por mouse e toque simulado, "Aproximar", teclado, foco preso e devolvido. |
| Dados (CA4) | passou | As duas imagens novas foram lidas inteiras: tudo fictício. |
| Peso (CA8) | passou | 876 KB (855 KiB), abaixo de 900 KB. `width` e `height` conferem com os arquivos. Saltos de layout de 0,003. |
| CA1, CA7, CA11 | passou | Sem rolagem horizontal, texto cortado ou erro no console; nada oculto sem JavaScript ou com movimento reduzido. |

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | Mantida da rodada 1, por decisão do PM: em 390px, cargo e squad ficam pequenos no recorte do M.01. A ampliação resolve. | frontend |
| baixa | `coops-pessoa.webp` e `coops-mesa.webp` foram trocadas com o mesmo nome. Não afeta a produção, onde ainda não existem, mas quem já abriu uma prévia da branch no mesmo endereço pode ver a versão antiga. Depois de publicar, toda troca precisa de nome novo. | frontend |

### Não testado e por quê

- O mesmo da rodada 1. As outras páginas não mudaram e não foram repetidas.

## Rodada 1, 2026-12-28: aprovado com ressalvas

Testado no Chromium em 1440, 1000, 768, 600, 390 e 360px, em português e inglês, e a ampliação também em 844x390. Conteúdo comparado com o repositório `coops-dp` (098d872).

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A abertura começa em 816px e o capítulo 01 em 1799px (1440px); em 390px, 609 e 1139px. |
| CA2 | passou | Seis movimentos visíveis sem clique, cada imagem no próprio bloco; M.06 só texto. |
| CA3 | passou, com ressalva | Arquivos de 2560px exibidos com até 1161px; nenhum ampliado acima do arquivo, nem com "Aproximar". Recortes sem palavra ou carta cortada em 1440, 768 e 390px. Letra pequena em um recorte, ver falhas. |
| CA4 | passou | Seis imagens lidas inteiras: pessoas, empresa e conteúdo fictícios. Sem metadados de autoria nos arquivos. |
| CA5 | passou | Seis imagens abertas e fechadas por mouse (1440px) e toque simulado (768, 390 e 844x390). Enter abre, setas trocam, Esc fecha, Tab fica preso e o foco volta à origem. "Aproximar" e "Afastar" funcionam. |
| CA6 | passou | Todos os textos entre aspas da spec estão nas páginas. Nada em português na interface em inglês, inclusive `alt`, `aria-label` e título. Sem chave sobrando no dicionário. |
| CA7 | passou | Sem rolagem horizontal e nenhum texto além da borda dos painéis, nas seis larguras e nos dois idiomas. |
| CA8 | passou | WebP com dimensões; só a imagem da abertura carrega de início em 390px. Total de 837 KB (817 KiB). Saltos de layout de 0,003. |
| CA9 | passou | Os sete itens do índice, progresso, idioma e próxima história (Santander Way) funcionam. |
| CA10 | passou | Nenhum dos nomes antigos na página. Cartão e chamada da Plots com o texto novo nos dois idiomas. O complemento "em uma plataforma só..." está nos dados, mas o cartão não o exibe, como já ocorre nas outras histórias. |
| CA11 | passou | Sem JavaScript e com movimento reduzido, nada fica oculto ou deslocado. |
| CA12 | passou | As seis imagens antigas saíram e nenhum arquivo as cita. |

Conferem com o produto: três áreas, seis decks da pessoa, seis do squad, oito do produto, champion por frente, perguntas sobre o que falta no pedido, conexão do próprio Claude, momento da iniciativa, skills de análise, cinco agentes de construção, aprovação do Gabriel antes de publicar e lista de espera. A saúde individual só aparece para a pessoa e a liderança direta (na falta dela, a do squad ou quem criou o projeto); no squad aparece só a média, a partir de três respostas.

Regressão: `index.html` e as 15 páginas de `cases/` sem imagem quebrada, rolagem horizontal ou erro no console. Os links internos respondem.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média | A abertura diz que o perfil reúne seis decks, mas a imagem termina no quarto (saúde, registros, skills e estudos). Jornada e entregas não aparecem nem na ampliação. Reproduzir: abrir a primeira imagem e rolar até o fim. Sugestão: captura com os seis decks ou outra legenda. | product-manager (captura), frontend |
| média | O M.04 diz que o agente lê em três frentes. No produto, usabilidade e métricas só rodam quando há telas anexadas; sem elas, só estratégia (`lib/agent/orchestrator.ts`, linha 25). A mesa do M.03 está sem telas ("Referências visuais" e "Fluxo ou protótipo" vazias), e o parecer da mesma iniciativa traz as três. Sugestão: "Com a mesa montada e as telas anexadas, ...", nos dois idiomas, e uma mesa com telas em uma próxima captura. | product-manager (texto e captura), frontend |
| baixa | O M.01 diz que a pessoa "mantém os próprios decks", mas em Registros ela só cria feedback; os outros tipos são do manager. | product-manager |
| baixa | Inglês do M.01: "keeps their own decks" soa como guardar. Melhor "maintains their own decks". | frontend |
| baixa | Em 390px, no recorte do M.01, o cargo fica com cerca de 9px e o squad com cerca de 7px. Nome e skill são legíveis, e a ampliação resolve. | frontend |

### Problemas que já existiam

- O cartão da página inicial mostra só o número do resultado, sem o complemento. "3 áreas" sozinho diz pouco; o mesmo vale para "4h" da Plots.
- Rótulos pequenos em `--pi3` e `--on3` têm contraste baixo, como registrado no design system.

### Não testado e por quê

- Clarity e fontes do Google: sem rede externa no teste. A serifada foi vista com a fonte reserva.
- Safari, Firefox e aparelho físico: só havia Chromium.
- Leitor de tela: conferidos nomes acessíveis, foco e textos alternativos.
- Duração de 2 meses, time de 3 pessoas e passagem de cinco plataformas para uma: não há fonte no repositório; dependem do Gabriel.
