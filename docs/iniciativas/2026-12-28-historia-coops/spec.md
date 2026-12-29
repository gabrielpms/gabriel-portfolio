# História da Coops: produto atual e novo padrão visual

**Pedido do Gabriel:** olhar o projeto da Coops e atualizar o case no portfólio "com as telas atuais e tudo mais".

## Problema e objetivo

A história publicada descreve uma suíte de cinco plataformas (Trail, Camping fire, Expedition, Jungle e Moon), com telas antigas. A Coops hoje é uma plataforma só, em cartas e decks, com três áreas: Gestão de time, Iniciativas e Ecossistema. Quem lê o portfólio vê um produto que não existe mais. A página também é a última no formato antigo. O objetivo é contar o produto atual, com as telas atuais, no padrão das outras 14 histórias.

## Escopo

- Inclui: `cases/coops.html`, as imagens dela, o cartão da Coops em `index.html` e a chamada "Próxima história" em `cases/plots.html`.
- Não inclui: vídeo de impacto, outras histórias, resultado de uso (não há dado).

## Padrão

O publicado em `cases/wine.html` e `cases/involves.html`: mesmas classes, CSS, JS, ampliação e recortes no celular (`.cut.part`). Saem o acordeão e o CSS que só ele usava.

## Imagens

Capturas reais da versão atual da plataforma (`main` do repositório `coops-dp`, 27/12/2026), rodada em ambiente local. Pessoas, empresa e conteúdos são fictícios. Todas têm 2560px de largura (1280 em 2x) e já estão em `assets/img/`.

| Lugar | Arquivo | Dimensões | Trecho no celular |
| --- | --- | --- | --- |
| Abertura | `coops-pessoa.webp` | 2560x3624 | o cartão da Lia, do avatar ao cargo |
| M.01 Gestão de time | `coops-time.webp` | 2560x2272 | duas ou três cartas de pessoas inteiras |
| M.02 Squads | `coops-squad.webp` | 2560x3550 | a mesa do squad, com nome |
| M.03 Iniciativas | `coops-mesa.webp` | 2560x2836 | duas cartas de contexto, em tamanho legível |
| M.04 Parecer do agente | `coops-parecer.webp` | 2560x1980 | duas cartas do parecer |
| M.05 Ecossistema | `coops-produto.webp` | 2560x2580 | dois decks do produto, em uma ou duas linhas |
| M.06 Construção | sem imagem, `.mvt.text` | | |

Nas imagens altas, no computador, use `.trecho` (já publicado em `involves-ferramentas-continuas.html`) para mostrar a parte principal sem esticar a página; a imagem inteira abre na ampliação. Nenhum recorte corta palavra ou carta no meio. Fundos do palco alternados como nas outras páginas.

## Textos em português

A tradução em `EN` é do front-end, com o tom das outras páginas. Nomes das áreas em inglês: Team management, Initiatives, Ecosystem.

- **Cabeçalho:** "História 12 · SaaS" · "Coops" · "de ferramentas soltas" · "a uma mesa única para todo o time." Papel, duração, time e complexidade não mudam.
- **Abertura:** rótulo "Perfil de uma pessoa"; legenda "O perfil de cada pessoa reúne seis decks: saúde, registros, skills, estudos, jornada e entregas."; nota "Telas em português, com dados fictícios."
- **01:** "o trabalho é coletivo," / "a informação fica espalhada."
  - Abertura do capítulo: "O feedback fica numa mensagem. O objetivo, numa planilha. O motivo da decisão, com alguém que mudou de time."
  - Texto: "A Coops é uma plataforma para times de design que reúne **conversas, objetivos, estratégia e iniciativas** em um lugar só, para quem lidera, mentora ou faz o produto."
  - Números: "3" áreas em uma plataforma só · "8" decks para cada produto · "3" pessoas no time.
  - Sai a figura dos públicos.
- **02:** "o problema não era" / "falta de registro."
  - De: "Uma suíte de cinco plataformas, cada uma para um momento do trabalho." Para: "Uma plataforma só, em que pessoas, iniciativas e produtos usam a mesma linguagem: cartas e decks."
  - Lista: "Juntar o que hoje fica em mensagens, planilhas e cadernos." · "Dar continuidade ao desenvolvimento de cada pessoa." · "Entender melhor cada pedido antes de desenhar." · "Deixar claro para onde cada produto está indo."
- **03:** "registrar precisa ser" / "tão simples quanto virar uma carta."
  - Aposta: "Trocar formulários e planilhas por *cartas e decks,* com uma pergunta por vez."
  - Texto: "A IA entra para ampliar o trabalho, não para substituir. Cada pessoa pode conectar o próprio Claude para analisar uma iniciativa, e quem decide continua sendo o time."
- **04:** "três áreas," / "uma mesma linguagem."
  - M.01 Gestão de time: "Quem lidera acompanha a evolução de cada pessoa entre uma conversa e outra, com registros, skills, objetivos e estudos. A pessoa acompanha junto, avalia as próprias skills e registra o que entrega. A saúde só aparece para ela e para a liderança direta." Legenda: "O time em cartas, com squad e skill principal de cada pessoa."
  - M.02 Squads: "Cada squad tem a própria mesa, com desafios, frentes de trabalho, estratégia, indicadores, alavancas e saúde do time. Cada frente pode ter um champion." Legenda: "A mesa do squad, que reúne seis decks."
  - M.03 Iniciativas: "Um pedido chega em uma frase. A Coops pergunta o que falta saber, e o time dá profundidade com cartas de contexto: impacto, objetivo, usuários, métricas e o que já foi tentado." Legenda: "A mesa de uma iniciativa, com as cartas de contexto."
  - M.04 Parecer do agente: "Com a mesa montada e as telas anexadas, o agente lê o material em três frentes, usabilidade, métricas e estratégia, e devolve um parecer com prioridades e o momento da iniciativa. O método vem das skills de análise que criei." Legenda: "O parecer reúne prioridades, usabilidade, tagueamento e leitura estratégica."
  - M.05 Ecossistema: "Cada produto reúne visão, desafios, apostas, recursos, dimensões estratégicas, indicadores, experimentos e insights. Quem chega entende o produto sem precisar perguntar." Legenda: "Um produto e os seus oito decks."
  - M.06 Construção com agentes: "A plataforma é construída com um time de agentes de IA: PM, designer, back-end, front-end e QA. Cada iniciativa parte de uma especificação, passa por teste e só vai ao ar com a minha aprovação."
- **05:** título igual. Abertura: "Lidero um time de 3 pessoas, com design manager e staff designer, cuidando da visão, do design system, da plataforma e da construção com IA."
  - Visão, "Definir a direção": "De cinco plataformas a uma só, com três áreas." · Design, "Criar a linguagem": "Cartas, decks e um design system usado em toda a plataforma." · Método, "Levar a análise ao produto": "Usabilidade, métricas e estratégia no parecer do agente." · Construção, "Construir com IA": "Agentes, Claude Code e GitHub."
- **06:** "o que a plataforma" / "já reúne."
  - Principal: "3" "áreas do trabalho de um time em uma plataforma só." · Linguagem "Cartas" "para pessoas, iniciativas e produtos" · Ecossistema "8 decks" "da visão aos insights de cada produto" · Agente "3 frentes" "usabilidade, métricas e estratégia" · Cuidado "Sigilo" "saúde visível só para a pessoa e a liderança direta" · Construção "Agentes" "da especificação ao teste".
  - Fecho: "A Coops está em construção, com lista de espera para os primeiros times."
- **07:** a citação não muda. "Reunir tudo em uma plataforma pediu uma linguagem só: a mesma carta serve para uma pessoa, uma iniciativa e um produto." · "Construir com IA permitiu a um time pequeno levar adiante uma plataforma inteira."
- **`index.html`, cartão da Coops:** `th` "Uma mesa única para todo o time." · `need` "Conversas, objetivos e decisões espalhados em ferramentas diferentes." · `k` "3 áreas" · `kl` "em uma plataforma só: time, iniciativas e ecossistema"
- **`plots.html`, próxima história:** "Uma mesa única para todo o time."

## Critérios de aceite

- [ ] CA1: a primeira imagem aparece antes do capítulo 01, em 1440px e 390px.
- [ ] CA2: os seis movimentos estão visíveis sem clique, cada imagem junto do texto que ela comprova.
- [ ] CA3: imagens nítidas, sem ampliar acima do arquivo; no celular, o recorte tem texto legível e não corta palavra nem carta no meio.
- [ ] CA4: nenhum dado de pessoa real nas telas, no `alt` ou no código, fora o nome do Gabriel onde já aparece.
- [ ] CA5: ampliação por mouse, teclado e toque, com foco preso e devolvido, e "Aproximar".
- [ ] CA6: os textos em português são os desta spec; tudo tem par em `EN`, inclusive `alt`, `aria-label`, rótulo "História" e título da aba. Chaves sem uso saem do dicionário da Coops.
- [ ] CA7: sem rolagem horizontal nem conteúdo cortado em 1440, 768, 390 e 360px, nos dois idiomas.
- [ ] CA8: WebP com `width` e `height`, carga preguiçosa fora da abertura, até 900 KB por página.
- [ ] CA9: índice, progresso, idioma e próxima história funcionam.
- [ ] CA10: nenhuma menção a Trail, Camping fire, Expedition, Jungle, Moon ou Lovable na página da Coops; o cartão da Coops na página inicial e a chamada na Plots mostram o texto novo nos dois idiomas.
- [ ] CA11: sem JavaScript ou com movimento reduzido, tudo fica visível.
- [ ] CA12: as seis imagens antigas da Coops saem de `assets/img/` se nenhuma página as usar.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | O padrão já está publicado; as telas são capturas reais |
| frontend | sim | Página, cartão da página inicial e chamada na Plots |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: profundidade de rolagem e cliques nas ampliações, antes e depois.

## Decisões e suposições

- A passagem de cinco plataformas para uma vem da comparação entre a história publicada e o produto atual. A confirmar com o Gabriel.
- Time de 3 pessoas e 2 meses foram mantidos da versão publicada. A confirmar.
- Não há dado de uso, então a história não afirma resultado de negócio.
- As trocas automáticas entre as três áreas ainda são poucas no produto; a página não promete integração entre elas.
- As cartas de resposta das ferramentas ainda são modelos prontos no produto, por isso não aparecem como obra do agente.

## Rodada 3: a plataforma completa

**Pedido do Gabriel (28/12/2026):** "Ta mostrando partes da interface, eu gostaria de mostrar mais a plataforma completa".

Leitura: trocar os recortes por telas inteiras e mostrar mais áreas. Esta seção substitui a tabela de imagens, o uso de `.trecho` e `.cut.part`, e os critérios CA3 e CA8. O resto da spec continua valendo.

### Regra

Toda imagem aparece inteira, com o menu do topo à vista, em qualquer largura, inclusive no celular. Nada de recorte. Quem quiser ler os detalhes abre a ampliação, que tem "Aproximar". Saem da página o CSS e o HTML de recorte que ficarem sem uso (`.trecho`, `.so-cel`, `--x`, `--dx` e afins).

### Imagens (`assets/img/`, 18 telas)

Cada tela abre na ampliação, na ordem abaixo, com título e legenda próprios.

| Lugar | Arquivo `coops-tela-…` | Dimensões | Título e legenda na ampliação |
| --- | --- | --- | --- |
| Abertura, grande | `time` | 2000x1803 | Gestão de time: "O time em cartas, com cargo, squad e skill principal." |
| Abertura, par | `iniciativas` | 1600x1000 | Iniciativas: "As iniciativas em andamento e o momento em que estão." |
| Abertura, par | `ecossistema` | 1600x1000 | Ecossistema: "Os produtos do projeto, cada um com a sua pilha de decks." |
| M.01, grande | `pessoa` | 2000x2850 | Perfil de uma pessoa: "Seis decks por pessoa: saúde, registros, skills, estudos, jornada e entregas." |
| M.01, grade 2x2 | `registros` | 1600x1658 | Registros: "Check-ins, feedbacks, entregas e méritos, em ordem." |
| | `saude` | 1600x1658 | Saúde: "O check-in do ciclo, visível só para a pessoa e a liderança direta." |
| | `skills` | 1600x1512 | Skills: "A nota da pessoa ao lado da nota da liderança." |
| | `jornada` | 1600x1512 | Jornada: "Objetivos e focos de desenvolvimento do ciclo." |
| M.02, grande | `squad` | 2000x2773 | Squads: "A mesa do squad, que reúne seis decks." |
| M.03, grande | `confere` | 2000x1678 | Confere se entendi?: "Antes de abrir a mesa, a Coops pergunta o que falta saber." |
| M.03, grande | `mesa` | 2000x2255 | Mesa da iniciativa: "O pedido e as cartas de contexto na mesma mesa." |
| M.04, grande | `parecer` | 2000x1547 | Parecer do agente: "O parecer reúne prioridades, usabilidade, tagueamento e leitura estratégica." |
| M.04, grande | `momento` | 2000x1381 | Momento da iniciativa: "O momento da iniciativa e as ferramentas indicadas para ele." |
| M.05, grande | `produto` | 2000x2036 | Um produto: "Um produto e os seus oito decks." |
| M.05, grade 2x2 | `produto-visao` | 1600x1072 | Visão do produto: "Visão, estratégia e proposta de valor." |
| | `produto-desafios` | 1600x1072 | Desafios do momento: "Problemas e lacunas do ciclo." |
| | `produto-indicadores` | 1600x1072 | Indicadores: "O valor de hoje ao lado da meta." |
| | `produto-insights` | 1600x1072 | Insights: "O que o time aprendeu no ciclo." |

- Abertura: rótulo "A plataforma, em três áreas". Nota: "Gestão de time, Iniciativas e Ecossistema: três áreas que usam a mesma linguagem de cartas e decks." e "Telas em português, com dados fictícios."
- Na página, cada tela leva o seu título visível (a legenda completa fica onde há uma tela por palco e na ampliação). Grades de 2 colunas no computador e no tablet; 1 coluna no celular.
- As telas têm fundo escuro: cantos arredondados e respiro entre elas, com o palco claro à volta, para cada uma ser lida como uma tela inteira.

### Critérios que mudam

- [ ] CA3: as 18 telas aparecem inteiras em 1440, 768, 390 e 360px, sem recorte e sem ampliar acima do arquivo; os textos são legíveis na ampliação com "Aproximar".
- [ ] CA8: WebP com `width` e `height`; só a abertura carrega de imediato; até 1.500 KB no total e até 200 KB na abertura.
- [ ] CA13: as três áreas da plataforma aparecem antes do capítulo 01.
- [ ] CA14: nenhuma referência aos seis arquivos antigos `coops-{pessoa,time,squad,mesa,parecer,produto}.webp`.
