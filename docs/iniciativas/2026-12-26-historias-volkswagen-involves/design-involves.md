# Design: Involves, gestão da área e design system

Base: `cases/flutter.html` publicado, com as mesmas classes, abertura (`.panel.ink.open` com `.tile.solo` e `.onote`), `.cut.part`, `.plain`, `.text` e ampliação `.lbs.flat` com "Aproximar". Nenhum componente ou token novo. Textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página.

Uma captura por `.stage`, em `.s-tint`. A sombra e o raio ficam em `.cut`. Legenda `.cap` depois da imagem. `--fw` é a largura do arquivo. Estados, foco, movimento reduzido e ausência de JavaScript: iguais aos do Flutter.

## `involves.html`

| Lugar | Bloco | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- |
| Abertura | `.open`, sem carga preguiçosa | `involves-dashboard-chapter.webp` | 1310 261 58 524 598 |
| M.01 | `.full.wide` | `involves-maturidade.webp` | 982 20 0 381.5 468 |
| M.02 | `.full.wide` | `involves-pdi-manual.webp` | 1369 603 6 379 417 |
| M.03, M.04 | `.plain` | sem imagem | |
| M.05 | `.full.wide` | `involves-saude-do-time.webp` | 1017 0 0 440 342 |
| M.06 | `.text` | sem imagem | |

A plataforma inteira abre a página. O M.05, que fala de medir a operação, mostra em tamanho legível o cartão de saúde do time, recortado da mesma tela recriada.

**Ordem da ampliação:** 0 dashboard, 1 maturidade, 2 PDI, 3 saúde do time.

| `data-shot` | Título PT | EN | Legenda PT | EN |
| --- | --- | --- | --- | --- |
| 0 | Dashboard do chapter | Chapter dashboard | Uma ilustração de como estruturamos nossa plataforma de acompanhamento do time. | Já existe |
| 1 | Maturidade | Maturity | A maturidade em estratégia de design que queremos alcançar, e onde o time estava. | Já existe |
| 2 | PDI manual | Manual development plan | A versão manual do nosso PDI, que depois virou uma plataforma SaaS. Dados pessoais ocultos. | The manual version of our development-plan tracker, which later became a SaaS platform. Personal data hidden. |
| 3 | Saúde do time | Team health | Detalhe da plataforma: a saúde do time nos últimos 30 dias. | A detail of the platform: team health over the last 30 days. |

- Legenda 1: sai "e o roadmap da área", porque o roadmap saiu da imagem.
- Legenda 2: "desfocados" vira "ocultos", porque os dados agora são barras.
- As chaves antigas dessas duas legendas podem sair do `EN`.

| `alt` | PT | EN |
| --- | --- | --- |
| 0 | Dashboard do chapter de design com quatro indicadores: 7 iniciativas ativas, 63% visioning, 0% de discovery completo e saúde do time em 2.8 de 5. Abaixo, gráfico da saúde do time em 30 dias | Design chapter dashboard with four indicators: 7 active initiatives, 63% visioning, 0% complete discovery and team health at 2.8 out of 5. Below, a chart of team health over 30 days |
| 1 | Escada de maturidade em cinco níveis: atuação emergencial, foco no tático, visão de produto, visão de ecossistema e cultura de inovação. O time está no foco no tático | Maturity staircase with five levels: emergency response, tactical focus, product vision, ecosystem vision and innovation culture. The team is at tactical focus |
| 2 | PDI com perfil, temas de interesse, mapa de skills em quatro níveis, objetivo de 2026 e plano de estudos | Development plan with profile, topics of interest, a skills map in four levels, a 2026 goal and a study plan |
| 3 | Gráfico da saúde do time em 30 dias, com média de 2.7 de 5 | Chart of team health over 30 days, averaging 2.7 out of 5 |

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `involves-dashboard-chapter.webp` | 2620x1312 | 78 KB | 1161 | 338 |
| `involves-maturidade.webp` | 1964x936 | 129 KB | 813 | 314 |
| `involves-pdi-manual.webp` | 2738x1524 | 199 KB | 813 | 314 |
| `involves-saude-do-time.webp` | 2034x684 | 28 KB | 813 | 314 |

Total: cerca de 435 KB. `involves-dashboard-chapter.webp` é o mesmo arquivo usado em `involves-ferramentas-continuas.html`.

## `involves-design-system.html`

| Lugar | Bloco | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- |
| Abertura | `.open`, sem carga preguiçosa | `involves-ds-cartoes.webp` | 658 6 0 226 278 |
| M.01, M.02, M.03 | `.plain` | sem imagem | |
| M.04 | `.full.wide` | `involves-ds-planos.webp` | 448 6 0 226 379 |
| M.05 | `.plain` | sem imagem | |
| M.06 | `.text` | sem imagem | |

A captura original virou duas imagens, para os componentes ficarem legíveis e o M.04 manter a sua prova sem repetir a abertura. A primeira traz os cartões; a segunda, a seleção de plano em duas versões, com os estados marcado e desmarcado, e o cartão de usuário.

**Ordem da ampliação:** 0 cartões, 1 planos.

| `data-shot` | Título PT | EN | Legenda PT | EN |
| --- | --- | --- | --- | --- |
| 0 | Componentes | Components | Componentes do novo design system da Involves. | Já existe |
| 1 | Variações e estados | Variants and states | Componentes do design system. | Já existe |

| `alt` | PT | EN |
| --- | --- | --- |
| 0 | Cinco cartões do design system: aviso de atualização, membros do time, mudança de plano, experiência profissional e integração | Five design system cards: update notice, team members, plan upgrade, work experience and integration |
| 1 | Seleção de plano em duas versões, com um item marcado e dois desmarcados, e cartão de usuário | Plan selection in two versions, with one item selected and two unselected, and a user card |

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `involves-ds-cartoes.webp` | 2632x1112 | 87 KB | 1161 | 338 |
| `involves-ds-planos.webp` | 1792x1516 | 90 KB | 813 | 314 |

Total: cerca de 180 KB.

## Textos comuns às duas páginas

| Uso | PT | EN |
| --- | --- | --- |
| Rótulo `.tl` da abertura | o título da imagem 0 | o mesmo |
| `aria-label` da abertura | o título da imagem 0 | o mesmo |
| `aria-label` da navegação | História | Story |
| Título da aba | História Involves | Involves Story |
| Título da aba | História Involves · Design System | Involves · Design System Story |

Botões e rótulos da ampliação: iguais aos de `cases/flutter.html`. `.onote` traz só a legenda da imagem 0, sem segunda nota.
