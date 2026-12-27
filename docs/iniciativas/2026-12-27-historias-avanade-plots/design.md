# Design: Avanade e Plots

Base: `cases/ze-delivery.html` para a Avanade e `cases/getninjas.html` (abertura `.mosaic.trio`, imagens `.dev`) para a Plots, com as mesmas classes, CSS, JS e ampliação. Aqui está só o que muda. Os textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página. Não há token nem componente novo; a Plots tem um arranjo próprio de três peças no M.02.

As imagens da abertura vão sem `loading="lazy"`; as demais, com carga preguiçosa.

## `avanade.html`

Uma imagem só, inteira na abertura e recortada no M.03. As duas usam `data-shot="0"`, e a ampliação tem um item: `.lbs.flat` com `--fw:3000px`, "Aproximar", sem contador e sem anterior e próxima. O capítulo 03 perde a figura `.cfig`. Recortes em 1/2,5 do arquivo (1200x560).

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.open`, `.tile.solo`, `.cut.part` | escuro | `avanade-quatro-frentes.webp`, inteira | 1200 48 184 286 340 (Frente 01, Métricas, e 12 designers) |
| M.01 PDI individual | `.plain` | | sem imagem | |
| M.02 Acompanhamento hands-on | `.plain` | | sem imagem | |
| M.03 Padronização de processo | `.full.wide`, `.cut.part.trecho` | `.s-tint` | a mesma, recortada | 1200 600 184 271 340 (Frente 03, Eficiência, e 4 cerimônias) |
| M.04 Mensuração da operação | `.plain` | | sem imagem | |

- **M.03 no computador:** `--dx:600;--dy:184;--dw:544;--dh:340`, com as frentes 03 e 04 e os dois números abaixo delas. Copie o CSS de `.trecho` de `ze-delivery.html`.
- **Por que o M.03:** a frente Eficiência diz "Processo por tipo de demanda", a mesma ideia do texto do movimento.
- **Abertura no celular:** começa na Frente 01. O título do diagrama fica de fora porque só caberia cortado ou com letras de 9px; aparece na ampliação.

| Uso | PT | EN |
| --- | --- | --- |
| Rótulo, título da ampliação e `aria-label` da abertura | Quatro frentes | Four fronts |
| Legenda, na abertura, no M.03 e na ampliação | Métricas, qualidade, eficiência e proposição: quatro frentes para 12 designers, com 4 cerimônias e PDI para todos em 5 meses. | Metrics, quality, efficiency and proposition: four fronts for 12 designers, with 4 ceremonies and a development plan for everyone in 5 months. |
| `alt` da abertura e da ampliação | O texto completo atual, sem mudança | Já existe |
| `alt` do M.03 | Detalhe do diagrama: frente 03, Eficiência, com processo por tipo de demanda, e 4 cerimônias criadas | Diagram detail: front 03, Efficiency, with a process for each type of request, and 4 ceremonies created |

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `avanade-quatro-frentes.webp` | 3000x1400 | 81 KB | 1161, e 813 recortada | 338 e 314, recortes |

## `plots.html`

Seis peças verticais com cantos transparentes: `<img class="dev">`, sem `.crop` e sem recorte no celular. Na ampliação, `.lbs` vertical com `.dev`, contador de 6 e sem "Aproximar".

| Lugar | Bloco | Fundo | Peças |
| --- | --- | --- | --- |
| Abertura | `.open`, `.mosaic.trio` | escuro | 0, 1, 2 |
| M.01 Parceria com a Brauer | `.plain` | | sem imagem |
| M.02 Criação da experiência | `.full`, `.stage.pecas` | `.s-tint` | 3, 4, 5 |
| M.03 Criação da temporada | `.text` | verde | sem imagem |

Três peças de 280px não cabem lado a lado nos 813px do bloco. No M.02 elas ficam em duas colunas, com a do meio deslocada, e viram a faixa deslizante já publicada quando o bloco tem até 560px. Só nesta página, no segundo `<style>`:

```css
@container (min-width:560.01px){
  .full .stage.pecas{display:grid;grid-template-columns:repeat(2,minmax(0,320px));gap:clamp(24px,4vw,56px)}
  .pecas .shot,.full .pecas .shot+.shot{position:relative;width:100%;margin:0;padding-bottom:56px}
  .pecas .shot:nth-child(1){grid-area:1/1}
  .pecas .shot:nth-child(2){grid-area:1/2/3/3;align-self:center}
  .pecas .shot:nth-child(3){grid-area:2/1}
  .full .pecas .shot .exp,.full .pecas .shot:first-child .exp{left:auto;right:0;bottom:0}
}
```

| `data-shot` | Arquivo | Rótulo e título PT / EN | `alt` PT | `alt` EN |
| --- | --- | --- | --- | --- |
| 0 | `plots-peca-gabriel-pinheiro.webp` | Estratégia em design / Design strategy | Peça da Plots com foto de Gabriel Pinheiro de braços cruzados sobre o símbolo da marca e o texto Estratégia em Design | Plots post with a photo of Gabriel Pinheiro, arms crossed, over the brand symbol and the text Design Strategy |
| 1 | `plots-peca-manifesto.webp` | Manifesto / Manifesto | Peça da Plots com o texto: Somos uma comunidade de muitas vozes. | Plots post with the text: We are a community of many voices. |
| 2 | `plots-peca-lancamento.webp` | Lançamento / Launch | Peça de lançamento de Design & Estratégia, com foto de um homem sorrindo, de mãos unidas | Launch post for Design & Strategy, with a photo of a smiling man, hands clasped |
| 3 | `plots-peca-lideranca-em-design.webp` | Novo curso / New course | Peça de novo curso, Liderança em Design, com foto de um homem de óculos e camiseta amarela | New course post, Design Leadership, with a photo of a man in glasses and a yellow T-shirt |
| 4 | `plots-peca-novas-turmas.webp` | Novas turmas / New classes | Peça de novas turmas, com três retratos em círculos e o botão saiba mais | New classes post, with three portraits in circles and a learn more button |
| 5 | `plots-peca-huxley-dias.webp` | Novo curso com Huxley Dias / New course with Huxley Dias | Peça de novo curso com Huxley Dias, em retrato preto e branco sobre blocos azuis | New course post with Huxley Dias, in a black and white portrait over blue blocks |

Legenda da abertura, do M.02 e de todos os itens da ampliação: "Peças da marca e campanhas de lançamento." (já existe). No `EN`, escreva `&` nas chaves; no HTML, `&amp;`.

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `plots-peca-gabriel-pinheiro.webp` | 952x1400 | 43 KB | 300 | 296 |
| `plots-peca-manifesto.webp` | 952x1400 | 31 KB | 300 | 296 |
| `plots-peca-lancamento.webp` | 952x1400 | 47 KB | 300 | 296 |
| `plots-peca-lideranca-em-design.webp` | 952x1400 | 64 KB | 320 | 241 |
| `plots-peca-novas-turmas.webp` | 952x1400 | 42 KB | 320 | 241 |
| `plots-peca-huxley-dias.webp` | 952x1400 | 46 KB | 320 | 241 |

Total da página: 273 KB.

## Bloco de resultados

Nas duas páginas, copie de `ze-delivery.html` a regra do último bloco (`.o:last-child:nth-child(even)`, de 561 a 860px). Na Plots, a letra acompanha a largura do bloco:

```css
.o{container-type:inline-size}
.o.big b{font-size:min(clamp(90px,11vw,160px),22.6cqi);white-space:nowrap}
@media (max-width:860px){.o:not(.big) b{font-size:min(40px,15cqi)}}
@media (max-width:560px){.o:not(.big) b{font-size:min(40px,12.6cqi)}}
```

"Abr 2026", "Masterclass" e "Temporadas" cabem em uma linha em 1440, 1000, 861, 768, 600, 390 e 360px, em português e em inglês. A Avanade não precisa.

## Outros textos

| Uso | PT | EN |
| --- | --- | --- |
| Nota da abertura, Avanade | Imagem em português. | Image in Portuguese. |
| Nota da abertura, Plots | Imagens em português. | Images in Portuguese. |
| `aria-label` da abertura, Plots | Peças da marca | Brand assets |
| Navegação | História | Story |
| Título da aba, Avanade | História Avanade | Avanade Story |
| Título da aba, Plots | História Plots | Já existe |
| Rótulo do cabeçalho | História 13 · Consultoria; História 11 · Educação | Já existem |
| Texto oculto dos links | Ampliar imagem | Enlarge image |
| `aria-label` da ampliação | Imagens ampliadas | Enlarged images |
| `aria-label` | Imagem anterior / Próxima imagem / Fechar | Previous image / Next image / Close |
| Botão, só na Avanade | Aproximar / Afastar | Zoom in / Zoom out |

Foco, hover, teclado e movimento reduzido: iguais aos publicados.

## Fidelidade das imagens recriadas

**Avanade**

- Instrument Serif, Inter e JetBrains Mono, as fontes do site. Textos, valores, cores, posições e bolinhas acesas conferem com a captura.

**Plots, em todas as peças**

- **Redesenhados em vetor:** símbolo, letreiro PLOTS, textos, formas, ícones e barras. O letreiro foi traçado a partir de uma captura com 20px de altura; os cantos são a melhor leitura possível.
- **Fontes próximas:** Montserrat Black nos títulos, Inter Tight nos textos e Open Sans no nome do perfil. O `t`, o `y`, o `&`, os pingos e a cedilha do título foram desenhados para acompanhar a original.
- **Fotos:** vêm da captura, só ampliadas duas vezes. Nenhum rosto, corpo ou roupa foi retocado nem gerado; ficam mais suaves que os textos.
- **Bordas das fotos:** nos 2 ou 3 pixels junto ao recorte, a mistura com o azul da captura foi trocada pela cor vizinha da própria foto.
- **Fundo da montagem:** saiu; os cantos são transparentes. Na fileira de cima, a captura cortava perto de 2px da barra branca, que foi completada.

**Plots, por peça**

- **Liderança em Design:** as letras antigas ficavam sobre a faixa desfocada da foto. Atrás delas, o desfoque foi preenchido com as cores ao redor, e o texto novo ocupa o mesmo lugar.
- **Huxley Dias:** a foto, já em preto e branco, perdeu o ruído de cor da compressão.
- **Novas turmas:** na captura, o ícone do botão aparece borrado; foi lido como um sinal de mais dentro de um círculo.
