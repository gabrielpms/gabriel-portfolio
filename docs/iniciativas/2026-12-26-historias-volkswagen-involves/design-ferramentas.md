# Design: Involves, ferramentas contínuas e rápidas

Base: `cases/flutter.html` publicado (`.open` com `.tile.solo`, `.mvt.full.wide`, `.cut.part`, `.plain`, `.text`, ampliação com "Aproximar"). Aqui está só o que muda. Textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página.

Todas as imagens são horizontais. Nas duas páginas, a primeira imagem vai em `.panel.ink.open`, sem `loading="lazy"`; as demais, com carga preguiçosa. O recorte de celular usa `--iw --x --y --w --h`, em pixels de metade do arquivo.

## Peça nova: recorte também no computador

Só no M.04 de ferramentas contínuas, para a Jungle não repetir a mesma vista da abertura. Classe `.crop` somada a `.cut.part`. A ampliação abre a imagem inteira.

```html
<span class="cut part crop" style="--iw:1400;--x:313;--y:302;--w:402;--h:322;--dx:89;--dy:114;--dw:862;--dh:524"><img …></span>
```

```css
@media (min-width:561px){
  .cut.crop{aspect-ratio:var(--dw)/var(--dh)}
  .cut.crop img{position:absolute;max-width:none;width:calc(var(--iw)/var(--dw)*100%);left:calc(var(--dx)/var(--dw)*-100%);top:calc(var(--dy)/var(--dh)*-100%)}
}
```

O seletor da imagem precisa vencer `.shot .cut img`: use `.shot .cut.crop img`.

## `involves-ferramentas-continuas.html`

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.open`, `.tile.solo` | escuro | `ferramentas-jungle.webp`, inteira | 1400 951 115 431 507 |
| M.01 Journey mapper | `.full.wide` | `.s-tint` | `ferramentas-journey-mapper.webp` | 1389 14 57 416 423 |
| M.02 Compass | `.full.wide` | `.s-green` | `involves-dashboard-chapter.webp` | 1310 260 60 526 218 |
| M.03 Mentorflow | `.text` | verde | sem imagem | |
| M.04 Visão de ecossistema | `.full.wide` | `.s-tint` | `ferramentas-jungle.webp`, recorte `.crop` no cartão "Mapa do Portfólio" | 1400 313 302 402 322 |

**Ordem da ampliação:** 0 Jungle, 1 Journey mapper, 2 Compass. A abertura e o M.04 usam `data-shot="0"`.

| `data-shot` | Rótulo e título (PT e EN) | Legenda (já existe) | `alt` PT | `alt` EN |
| --- | --- | --- | --- | --- |
| 0 | Jungle | Jungle: alinhamento de estratégia e visão de produto. | Jungle: mapa do portfólio com sustentação, alcance e diversificação, sinergia de 84% e cartões de concorrentes, tendências e iniciativas | Jungle: portfolio map with sustaining, reach and diversification, 84% synergy, and cards for competitors, trends and initiatives |
| 1 | Journey mapper | Journey mapper: as etapas da jornada. | Journey mapper: sete das 15 etapas da jornada ligadas por uma linha, com os detalhes da etapa Ver detalhes do PDV abertos | Journey mapper: seven of the journey's 15 steps connected by a line, with the details of the View store details step open |
| 2 | Compass | Compass: acompanhamento do time. | Compass: iniciativas ativas, visioning e versioning, discovery completo e a saúde do time em 30 dias | Compass: active initiatives, visioning versus versioning, completed discovery and team health over 30 days |

`alt` da imagem do M.04, que mostra só o recorte: PT "Mapa do portfólio na Jungle: sustentação, alcance e diversificação, com dois produtos e sinergia de 84%"; EN "Portfolio map in Jungle: sustaining, reach and diversification, with two products and 84% synergy".

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `ferramentas-jungle.webp` | 2800x1280 | 55 KB | 1162 e 813 | 338 e 314 |
| `ferramentas-journey-mapper.webp` | 2778x1370 | 83 KB | 813 | 314 |
| `involves-dashboard-chapter.webp` | 2620x1312 | 78 KB | 813 | 314 |

## `involves-ferramentas-rapidas.html`

O capítulo 03 perde a figura `.cfig`, que sobe para a abertura.

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.open`, `.tile.solo` | escuro | `ferramentas-lista.webp` | 1144 12 225 373 610 |
| M.01 Critic companion | `.full.wide` | `.s-tint` | `ferramentas-critic-companion.webp` | 1107 375 330 360 409 |
| M.02 Discovery planner | `.full.wide` | `.s-green` | `ferramentas-discovery-planner.webp` | 1142 170 495 500 203 |
| M.03 OKRs companion | `.full.wide` | `.s-tint` | `ferramentas-okr-companion.webp` | 1122 356 24 424 211 |
| M.04 Track finder | `.plain` | | sem imagem | |
| M.05 Root cause mapper | `.text` | verde | sem imagem | |

**Ordem da ampliação:** 0 lista, 1 Critic, 2 Discovery, 3 OKR.

| `data-shot` | Rótulo e título PT / EN | Legenda | `alt` PT | `alt` EN |
| --- | --- | --- | --- | --- |
| 0 | As cinco ferramentas / The five tools | As ferramentas de design reunidas em um só lugar. (já existe) | Página Suas ferramentas de design, com Critic Companion, Discovery Planner, Track Finder, Root Cause Mapper e OKR Companion | Your design tools page, with Critic Companion, Discovery Planner, Track Finder, Root Cause Mapper and OKR Companion |
| 1 | Critic companion | Critic companion analisando a arquitetura de informação. (já existe) | Critic companion na etapa 3 de 6 da análise, com a tela analisada desfocada | Critic companion on step 3 of 6 of the analysis, with the screen under review blurred |
| 2 | Discovery planner | Discovery planner. (igual em EN) | Discovery planner na etapa de contexto, com os campos de problema de negócio e hipóteses iniciais | Discovery planner on the context step, with fields for the business problem and initial hypotheses |
| 3 | OKR companion | OKR companion. (igual em EN) | OKR companion com três perguntas: estratégia do ciclo, o que o produto faz e como ele gera dinheiro | OKR companion with three questions: strategy for the cycle, what the product does and how it makes money |

Nota depois da legenda do M.01 e na ampliação 1: PT "Tela analisada desfocada."; EN "Screen under review blurred."

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `ferramentas-lista.webp` | 2288x1696 | 131 KB | 1144 | 338 |
| `ferramentas-critic-companion.webp` | 2214x1478 | 39 KB | 813 | 314 |
| `ferramentas-discovery-planner.webp` | 2284x1652 | 104 KB | 813 | 314 |
| `ferramentas-okr-companion.webp` | 2244x1796 | 102 KB | 813 | 314 |

A lista tem 2288px: limite a `.cut` da abertura a `max-width:1144px`, centralizada, para manter o dobro da resolução.

## Outros textos, nas duas páginas

| Uso | PT | EN |
| --- | --- | --- |
| Nota da abertura | Telas em português. | Screens in Portuguese. |
| `aria-label` da abertura, contínuas | Tela da Jungle | Jungle screen |
| `aria-label` da abertura, rápidas | As cinco ferramentas | The five tools |
| Texto oculto dos links | Ampliar imagem | Enlarge image |
| `aria-label` da ampliação | Imagens ampliadas | Enlarged images |
| `aria-label` | Imagem anterior / Próxima imagem / Fechar | Previous image / Next image / Close |
| Botão | Aproximar / Afastar | Zoom in / Zoom out |

Foco, hover, teclado e movimento reduzido: iguais aos publicados. "História" na navegação já existe no `EN` das duas páginas.

## Fidelidade das imagens recriadas

- **Fontes:** Selawik no lugar da Segoe UI, com cada linha ajustada à largura da original; Noto Sans no título da lista. Emojis equivalentes.
- **Journey mapper:** saiu a oitava etapa, cortada na borda. Na miniatura do cartão aberto, saíram o botão cortado no topo e o segundo cartão, também cortado. O texto que o cartão cobre na faixa "Posicionamento vertical" continua coberto.
- **Jungle:** termina depois dos três cartões. "Estratégia & Visão" e "Q1 2026 OKRs" estão cortados na fonte e saíram.
- **Lista:** os dois cartões de baixo estão cortados na fonte logo depois da descrição. O texto está completo; a borda inferior foi fechada ali, sem "Abrir ferramenta", que não aparece.
- **OKR companion:** o formulário continua na fonte. O cartão foi fechado depois da terceira pergunta, a última visível.
- **Critic companion:** a tela analisada é a captura original com desfoque aplicado antes de reduzir e ampliar, sem texto recuperável.
- "actionable" (lista) e "1 Críticas" (Jungle) são o texto da fonte.
