# Design: Flutter, gestão do time e cadastro e acesso

Base: `cases/santander.html` e o `design.md` da visualização de histórias. Mesmas classes, abertura, ampliação, dados em duas colunas no celular e resultados. Aqui está só o que muda. `.plain` e o "Aproximar" estão definidos em `design-bv-getninjas.md` e valem também aqui. Textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página.

## Componente novo: captura horizontal

Use em `.mvt.full.wide` e na abertura de `flutter.html`. No celular a captura aparece recortada num trecho legível, e a ampliação abre inteira. `--iw` é a largura do sistema de coordenadas; `--x --y --w --h`, o trecho.

```html
<a class="shot cut" href="ARQUIVO" data-shot="N" style="--iw:962;--x:0;--y:0;--w:482;--h:494"><img …></a>
```

```css
.full.wide .stage{padding:clamp(12px,2vw,28px)}
.cut{display:block;position:relative;overflow:hidden;border-radius:14px}
.full.wide .cut{width:100%}
.cut img{display:block;width:100%;height:auto;border-radius:0}
@media (max-width:560px){
  .full.wide .stage{padding:12px 12px 72px;overflow:visible}
  .cut{aspect-ratio:var(--w)/var(--h)}
  .cut img{position:absolute;max-width:none;width:calc(var(--iw)/var(--w)*100%);left:calc(var(--x)/var(--w)*-100%);top:calc(var(--y)/var(--h)*-100%)}
}
```

- A sombra `--shot` vai em `.cut`, não na imagem. O botão `.exp` fica no canto do `.stage`, embaixo, com 72px livres (`padding-bottom`) em todas as larguras, para não cobrir a captura.
- Uma captura por `.stage`. Anule para `.wide` a largura de 320px, a margem do segundo `.shot` e a faixa horizontal do `.full`.
- Ampliação horizontal com "Aproximar", como na spec, e legenda abaixo da imagem.

## `flutter.html`

**Abertura** (`.open`, sem `.mosaic`): só o pulso do time, com 100% da largura, como `.tile` com `.cut` e rótulo. Sem `loading="lazy"`. No celular, margem lateral de 18px. Embaixo, `.onote` com a legenda do pulso e a nota. O capítulo 03 perde a figura, que passou para a abertura.

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.open` | escuro | `1b66b0e9f68a.webp` | 1400 0 0 706 821 |
| M.01 | `.full.wide` | `.s-tint` | `flutter-gestao-maturidade.webp`, legenda; depois um segundo `.stage` com `flutter-gestao-proximos-ciclos.webp`, legenda | maturidade: 962 0 0 482 494. Ciclos: inteira, 1040 0 0 1040 410 |
| M.02 | `.plain` | | sem imagem | |
| M.03 | `.full.wide` | `.s-tint` | `flutter-gestao-jornada-mapeada.webp` | 1400 200 80 500 450 |
| M.04 | `.plain` | | sem imagem | |
| M.05 | `.full.wide` | `.s-tint` | `flutter-gestao-pdi.webp` | 1400 878 484 515 380 |
| M.06 | `.text` | verde | sem imagem | |

Os próximos ciclos saem do M.02 e vão para o M.01, porque é o texto do M.01 que cita "os horizontes dos próximos ciclos".

**Ordem da ampliação:** 0 pulso, 1 maturidade, 2 ciclos, 3 jornada, 4 PDI.

| `data-shot` | Rótulo e título PT | EN | Legenda e `alt` (iguais, já existem) |
| --- | --- | --- | --- |
| 0 | Pulso do time | Team pulse | Pulso do time: saúde, clareza estratégica, check-ins e distribuição entre versioning e visioning. |
| 1 | Maturidade | Maturity | A maturidade em estratégia que o time quer alcançar, e onde ele estava. |
| 2 | Próximos ciclos | Coming cycles | A jornada nos próximos ciclos: de champions e fricção à cultura instalada. |
| 3 | Jornada mapeada | Mapped journey | Jornada mapeada com sentimento por etapa, problemas, oportunidades e evidências. |
| 4 | PDI e skills | Development plan and skills | Acompanhamento de PDI e mapa de skills de cada designer. |

| Outros textos | PT | EN |
| --- | --- | --- |
| Nota da abertura | Nomes do time ocultos nas imagens. | Team names are hidden in the images. |
| `aria-label` da abertura | Pulso do time | Team pulse |
| Texto oculto dos links | Ampliar imagem | Enlarge image |
| `aria-label` da ampliação | Imagens ampliadas | Enlarged images |
| `aria-label` | Imagem anterior / Próxima imagem | Previous image / Next image |

| Arquivo | Dimensões | Tamanho | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| `1b66b0e9f68a.webp` | 1400x821 | 32 KB | 1161 | 338 |
| `flutter-gestao-maturidade.webp` | 1924x988 | 126 KB | 813 | 314 |
| `flutter-gestao-proximos-ciclos.webp` | 2080x820 | 87 KB | 813 | 314 |
| `flutter-gestao-jornada-mapeada.webp` | 1400x672 | 33 KB | 813 | 314 |
| `flutter-gestao-pdi.webp` | 1400x870 | 51 KB | 813 | 314 |

Total: cerca de 325 KB.

## `flutter-cadastro-acesso.html`

**Abertura** (`.open` com `.mosaic`): três colunas. Conta encontrada e primeiro depósito inteiros; CPF e identidade recortados, empilhados na primeira coluna. Ordem no HTML, que é a da faixa no celular: CPF, conta, depósito, identidade. Até 900px, todas inteiras. O capítulo 03 perde a figura; as duas telas vão para a abertura e para o M.01.

```css
.t-cpf{grid-area:1/1/2/2;--ar:1125/980;--y:0%}
.t-identidade{grid-area:2/1/4/2;--ar:1125/1338;--y:28.3%}
.t-conta{grid-area:1/2/4/3;--ar:1125/2504;--y:0%}
.t-deposito{grid-area:1/3/4/4;--ar:1125/2504;--y:0%}
/* até 900px: .crop{aspect-ratio:1125/2504} */
```

| Lugar | Bloco | Fundo | Imagem | Legenda |
| --- | --- | --- | --- | --- |
| M.01 | `.full` | `.s-tint` | CPF e conta encontrada, desalinhadas; faixa horizontal no celular | A partir do CPF, a plataforma identifica quem já tem conta e mostra o caminho certo para entrar. |
| M.02 | `.split` | `.s-green` | primeiro depósito | Primeiro depósito com as etapas visíveis e a regra do PIX no mesmo CPF explícita. |
| M.03 | `.split.inset` | `--tint`, do próprio cartão | confirmação de identidade | Confirmação de identidade com dicas para o reconhecimento facial. |
| M.04 | `.text` | verde | sem imagem | |

As três legendas já existem no `EN`. Os arquivos têm cantos retos: o arredondamento é do CSS.

**Ordem da ampliação:** 0 CPF, 1 conta, 2 depósito, 3 identidade.

| `data-shot` | Rótulo e título PT / EN | Legenda da ampliação | `alt` PT | `alt` EN |
| --- | --- | --- | --- | --- |
| 0 | CPF / Tax ID | a mesma do M.01 | Tela que pede o CPF para verificar se a pessoa já tem conta | Screen asking for the tax ID (CPF) to check whether the person already has an account |
| 1 | Conta encontrada / Account found | a mesma do M.01 | Tela de conta encontrada, com as opções de entrar com a senha ou com a conta Google | Account found screen, with the options to sign in with the password or a Google account |
| 2 | Primeiro depósito / First deposit | a mesma do M.02 | igual à legenda (já existe) | já existe |
| 3 | Identidade / Identity | a mesma do M.03 | igual à legenda (já existe) | já existe |

| Outros textos | PT | EN |
| --- | --- | --- |
| Legenda da abertura | CPF, conta encontrada, primeiro depósito e confirmação de identidade. | Tax ID, account found, first deposit and identity confirmation. |
| Nota da abertura | Telas em português, com dados fictícios. | Screens in Portuguese, with fictitious data. |

Os `aria-label` e o texto oculto são os do Santander Way ("Telas do app", "Ampliar tela", "Telas do app ampliadas", "Tela anterior", "Próxima tela", "Fechar"), com as mesmas traduções.

| Arquivo (`flutter-acesso-…`) | Dimensões | Tamanho | Abertura 1440 / 390 | Movimento 1440 / 390 |
| --- | --- | --- | --- | --- |
| `informe-cpf.webp` | 1125x2504 | 40 KB | 372 / 296 | 320 / 241 |
| `conta-encontrada.webp` | 1125x2504 | 55 KB | 372 / 296 | 320 / 241 |
| `primeiro-deposito.webp` | 1125x2504 | 87 KB | 372 / 296 | 320 / 282 |
| `confirmar-identidade.webp` | 1125x2504 | 71 KB | 372 / 296 | 320 / 282 |

Total: cerca de 253 KB.

## Fidelidade das imagens recriadas

- **Maturidade:** o título do slide está cortado na fonte e ficou de fora. As quatro colunas, o "Estamos aqui" e as etiquetas estão completos. A legenda da página já explica o quadro.
- **Próximos ciclos:** a fonte escreve "Champions e Frição", com um "c" só. Mantido como está.
- **Jornada mapeada:** mesma captura, sem os 22px de baixo, que cortavam uma linha de texto ao meio.
- **Telas de cadastro e acesso:** a fonte tipográfica do app não está disponível; usada a Reddit Sans, a mais próxima, ajustada à largura de cada linha. Logotipo, ícones e ilustração redesenhados sobre a captura. Sem o sublinhado azul do depósito. "óculos escuro" é o texto da fonte.
- **PDI:** arquivo novo. Nomes, função e nota de saúde de liderados cobertos com barras sólidas, porque o desfoque anterior ainda sugeria a forma das palavras.
