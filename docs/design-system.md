# Design system do portfólio

Extraído do código no ar (`index.html` e `cases/`). A fonte da verdade são as variáveis em `:root` de cada página.

## Cores

| Uso | Tokens |
| --- | --- |
| Fundo da página e painéis escuros | `--page` `#090D0B`, `--ink` `#0F1512`, `--ink2` `#141C18` |
| Texto sobre escuro: principal, secundário, apoio | `--on` `#ECF4EE`, `--on2` (72%), `--on3` (48%) |
| Linhas sobre escuro | `--line` (10%), `--line2` (16%) |
| Verdes de painel, usados em degradê | `--g0` `#0A3223`, `--g1` `#0F4A32`, `--g2` `#15653F` |
| Destaque sobre escuro | `--mint` `#BFF0D2`, `--mint2` `#86D9A8` |
| Painel claro | `--paper` `#EEF2EE`, linhas em `--pline` `#D5DDD7` |
| Texto sobre claro: principal, secundário, apoio | `--pink` `#0E1A14`, `--pi2` `#4A5A51`, `--pi3` `#8A968F` |
| Destaque sobre claro | `--gd` `#16623D` |

`--pink` é o texto escuro do painel claro ("paper ink"), não a cor rosa. `--on3` e `--pi3` têm contraste baixo: confira antes de usar em texto essencial.

## Tipografia

| Token | Fonte | Uso |
| --- | --- | --- |
| `--sans` | Inter | Texto e títulos. Títulos em peso 800 e espaçamento de letra negativo (cerca de -.045em) |
| `--serif` | Instrument Serif itálica | Linha de abertura dos títulos e frases de destaque |
| `--mono` | JetBrains Mono | Números, anos e rótulos técnicos |

Título de seção (`.ttl`): linha em serifada itálica seguida do título forte em Inter. Rótulos pequenos são em caixa alta, peso 600, com espaçamento de letra aberto (`.eyebrow`).

## Estrutura

- A página é uma pilha de painéis (`.panel`) com raio de 24px e 12px entre eles; no celular, 20px e 8px.
- Variações: `.panel.green`, `.panel.ink` e `.panel.paper`. Alterne-as entre seções vizinhas. Verde e escuro levam textura de grão (`--grain`).
- Conteúdo dentro de `.in`: largura máxima de 1160px e margem lateral `--pad`.
- Cartões com raio de 18px a 20px, borda de 1px e fundo translúcido sobre escuro, ou branco sobre claro.
- Não há um conjunto único de pontos de quebra. Os mais usados são 900px, 760px, 640px e 560px; siga o do componente vizinho.

## Componentes

| Componente | Classe | Observação |
| --- | --- | --- |
| Navegação flutuante | `.fnav`, `.links` | Pílula translúcida, item ativo com `.on` |
| Troca de idioma | `.lang` | Botões com `aria-pressed` |
| Botão principal e secundário | `.btn`, `.btn.o` | Pílula |
| Link em pílula | `.golink` | |
| Convite de contato das histórias | `.panel.paper.cta` | Último bloco de cada história, depois da próxima; botões próprios para fundo claro |
| Cartão de competência | `.ft` em `.feats` | Três colunas |
| Número de destaque | `.st` em `.stats`, `.kpi` | Número em degradê de branco para menta |
| Etiquetas | `.chips` | |
| Pergunta flutuante | `.dst` | Pílula de 44px (`.dstp`) no canto inferior direito, acima de "Perguntas" no celular; "Sim" abre a caixa de três linhas (`.dstc`, `.dstl`) no lugar. Fundo sólido em `--ink`, para servir sobre seções claras e escuras |
| Abas | `.tabs` | Item ativo com `aria-selected` |
| Cartão de conteúdo | `.it` em `.grid3` | Sobre painel claro |
| Colunas de liderança | `.ldg`, `.ldc` | Quatro colunas separadas por linha |

## Movimento

- Curva única: `--ease` (`cubic-bezier(.19,1,.22,1)`), com transições longas e suaves.
- Entrada de blocos com `.rv`, que recebe `.vis` ao aparecer. No hover, cartões sobem de 3px a 5px.
- Todo movimento novo precisa de alternativa em `prefers-reduced-motion`.

## Foco

`:focus-visible` com contorno de 2px em `--mint` e afastamento de 3px. Sobre painel claro o menta tem pouco contraste: use `--gd`.
