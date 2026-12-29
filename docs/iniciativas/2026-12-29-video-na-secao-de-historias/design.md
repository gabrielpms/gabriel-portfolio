# Design: vídeo integrado ao fundo (rodada 2)

Feito direto em `index.html`, sem protótipo separado, porque o resultado depende do movimento.

## Ideia

Durante o vídeo, a seção inteira é a cena. O vídeo não tem moldura, e o que se vê em volta dele, inclusive atrás do título, é a continuação borrada das próprias bordas.

- **Fundo (`.hvamb`):** canvas de cerca de 40 pontos de largura, ampliado para o painel todo. Recebe os últimos 5% de cada borda do vídeo, espelhados e esticados para fora, com desfoque. Usar só a borda evita que a cor clareie de novo depois da emenda.
- **Título:** um teto de brilho segura os claros atrás do texto e não altera a cor das cenas escuras. O rótulo "04 · Impacto" passa de `--on3` para `--on2` enquanto há vídeo.
- **Fusão (`mask-image`):** longa e em curva suave de dez pontos, para o desenho se dissolver em vez de parar numa reta: 17% em cima, 12% embaixo e 10,5% nos lados. No celular em pé não há fusão lateral: o vídeo encosta nas bordas do painel.
- **Rótulo da Volkswagen:** é o único texto dentro da faixa de cima. De 66,2 a 79,1 s (classe `.rot`), uma elipse no canto esquerdo suspende a fusão longa ali e o mantém legível. Se o vídeo for reeditado, esse trecho precisa ser revisto.
- **Tom na abertura:** o grão do painel clareava só o fundo, porque o vídeo fica por cima dele. Na cena, o grão baixa para 35% e os tons se igualam. O fundo também troca do pôster para o primeiro quadro de uma vez, junto com o vídeo.
- **Tela cheia:** vídeo puro, sem fusão nem efeito.

- **Rodada 3:** o filme passou a 118 s, com a cena nova da Flutter de 13 a 35 s (`impacto-v6-*`). Todo o texto dela, inclusive o rótulo, está fora das faixas de fusão, então não precisa de suspensão.
- **Rodada 4:** o filme passou a 126,5 s, com a cena nova do Banco BV de 79,3 a 91,8 s, nos mesmos nomes de arquivo (`impacto-v6-*`, ainda não publicados). Todo o texto dela está fora das faixas de fusão. A cena da Volkswagen não mudou de lugar, então o trecho do rótulo continua igual.
- **Mais espaço para o vídeo:** só com `.cena`, o respiro de cima cai de 128 para 88 px em 1440 e o vão entre texto e vídeo, de 60 para 6 px (12 px no celular), porque a fusão de cima já separa os dois. Os cartões mantêm os espaços de antes. Na troca, o título fica parado na tela: a rolagem compensa a diferença.

## Controles

- Um só grupo solto abaixo do vídeo: "Pular vídeo" em destaque e o primeiro no foco, depois som, pausa e tela cheia, com fundo escuro translúcido. Todos com 44px.
- Enquanto o vídeo ainda entra na tela, o grupo acompanha a borda de baixo da janela. Com o vídeo inteiro à vista, fica fora dele. Isso substitui o "Pular vídeo" no canto superior direito.
- Até 760px, o grupo sobe para não ficar sob o botão "Perguntas". Enquanto menos de 124px do vídeo entraram na tela, só "Pular vídeo" aparece; som, pausa e tela cheia surgem em 0,25 s quando já cabem acima dele. Com foco de teclado no grupo, todos aparecem.
- O progresso é um fio de luz de 1px, sem trilho.

## Movimento e estados

- O fundo é repintado até 14 vezes por segundo, só com o vídeo tocando, na tela e fora da tela cheia.
- Antes do vídeo: escuro fixo, depois o pôster. Se o canvas falhar, fica o escuro fixo.
- Ao abrir os cartões, a cena se dissolve em 1,1 s até o verde de sempre. Com movimento reduzido, a troca é imediata.
- **Início automático:** com o vídeo maior, quem chega pelo menu em telas largas vê só metade dele. Por isso ele começa com 60% visível ou quando ocupa 38% da altura da janela, o que vier primeiro.

## Textos

Só a duração no rótulo do vídeo: "Vídeo: resultados dos projetos em 2 minutos e 6 segundos" / "Video: project results in 2 minutes and 6 seconds".

## Proposta para o design system, depois da aprovação

- Padrão "cena": mídia sem moldura, com o painel continuando as cores dela (`.hvamb` e `.cena`).
- Botão sobre mídia: fundo `rgba(9,13,11,.62)`, sem borda e sem `backdrop-filter`.
