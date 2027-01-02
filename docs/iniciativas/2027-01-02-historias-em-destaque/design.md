# Design: três histórias em destaque

Protótipo: `prototipo/faixa.html` (CSS, HTML e entradas do `EN`). O site não mudou.

## Decisões

- **Fechada:** pílula de 44px de altura, centralizada, inteira clicável. Fica entre `#hv` e `#hvcards`: abaixo do vídeo enquanto ele toca, antes das categorias depois dele.
- **Aberta:** uma caixa dividida por linhas, sem imagem, com uma linha por história: número, nome, legenda curta e seta. Mais leve que as categorias.
- **Sem botão "Não":** quem não tem pressa segue a página.
- **Fechar:** × no canto. O foco vai para o × ao abrir e volta à pílula ao fechar.

## Responsividade

| Largura | Aberta |
| --- | --- |
| Acima de 900px | Três colunas, 103px de altura |
| Até 900px | Três linhas de 54px, cerca de 206px de altura |

## Estados

- Fundo `rgba(9,13,11,.34)`; com o vídeo (`.cena`), `.72`, para o texto continuar legível nas cenas claras.
- Hover: fundo mais escuro na pílula e menta a 7% nas linhas. Foco: contorno de 2px em `--mint`.
- Movimento reduzido: sem transição.

## Para o front-end

- **Medição:** a regra `a[href^="/cases/"]` de `medicao-v3.js` já conta estes links como `cartao_<história>`. Na v4, a regra de `.dstl a` (`destaque_<história>`) vem antes dela; a pílula envia `pouco_tempo_sim`.
- **Fim do vídeo:** conferir em `abre()` que quem está lendo a faixa não a perde quando o vídeo dá lugar às categorias.
