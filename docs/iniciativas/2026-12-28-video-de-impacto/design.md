# Design: vídeo de impacto

Filme de 75 segundos, 1920x1080, 30 quadros por segundo. O vídeo exportado não fica no repositório.

## Conceito

Um fio de luz atravessa o filme inteiro. Coral é complexidade, menta é valor, e cada sala repete essa passagem: começa coral e termina menta quando o resultado aparece. O fio é um único traço de 420 pontos. Nas trocas de cena ele se deforma de um desenho para o outro (linha, corredor, onda, garrafa, estrada, mapa, rede de pessoas, planta, seta), por isso não há corte.

## Cenas

| Cena | Movimento principal | Passagem para a próxima |
| --- | --- | --- |
| 1. O emaranhado | 66 fios em 3D crescem, a câmera gira e recua. Em 6 s tudo congela e só a câmera avança | As pontas puxam o nó até virar linha |
| 2. A tese | A luz corre pela linha e as letras nascem dela: a frase para cima, "valor." para baixo | A câmera corre para a direita e a linha dobra em corredor |
| 3. Flutter | 620 pontos se acumulam na porta. Cada celular que sobe libera mais pontos | A câmera atravessa os celulares e a porta. O número ocupa a tela |
| 4. Santander Way | Cinco linhas e cinco telas, vista explodida, um aparelho. Recuo até um campo de milhares | Mergulho no campo. O fio sobe e vira garrafa |
| 5. Wine | A página abre como janela a partir da garrafa. Etiquetas se ligam ao perfil | A página sai pela direita e o fio vira estrada |
| 6. Futuro | Estrada em velocidade, central multimídia curva, placas que chegam e passam | A câmera sobe. A estrada vira mapa, e os nós do mapa viram pessoas |
| 7. Times | 21 pontos soltos se organizam em grupos de 12, 4 e 5 | Recuo de uma vez: a cena inteira vira a sala "Times" |
| 8. O conjunto | Planta com seis salas em perspectiva, ligadas pelo fio | Pisos se dobram, dois a dois, em cartões |
| 9. O convite | Os três cartões do site, com avanço lento da câmera | O fio termina em seta para baixo |

## O que veio do site

- **Cores:** `--page`, `--ink`, `--ink2`, `--g0` a `--g2`, `--mint`, `--mint2`, `--on`, e o verde-azulado do degradê do hero.
- **Tipografia:** Inter 800 com espaçamento negativo, Instrument Serif itálica na frase de destaque, JetBrains Mono nos rótulos.
- **Movimento:** a curva `--ease`. As saídas usam a mesma curva invertida. Os voos de câmera combinam ida e volta dela com uma aceleração suave.
- **Número de destaque:** degradê de branco para menta, como `.st`.
- **Cartões de categoria:** degradê, ondas, ícones e título de `.catcard`, redesenhados em canvas. Só os títulos entram, porque a spec não prevê número, descrição e chamada.
- **Rastros de luz:** os da longa exposição do retrato do hero.
- **Grão:** fixo, para tirar as faixas dos degradês sem pesar no arquivo.

## O que é novo

- **Coral `#E8743B` como cor de linguagem:** hoje o coral só aparece no canvas do hero, em outro tom.
- **Coral claro `rgb(255,190,152)`:** usado nas frases em serifada sobre fundo escuro. O coral puro perderia contraste em cima dos fios corais.
- **Placa, sala em planta e moldura de aparelho:** existem só no filme.

**Proposta para o design system, se o Gabriel aprovar:** incluir `--coral` `#E8743B` como cor de complexidade, restrita a ilustração e movimento, sempre em par com `--mint`. Não usar em botão nem em texto pequeno.

## Decisões

- **Marca da casa de apostas:** coberta com a cor de fundo na textura, antes de qualquer uso, então vale para telas inclinadas e miniaturas. No rodapé, a frase inteira foi coberta, porque sem a marca ela ficaria pela metade. A chave é `HIDE_BET_BRAND`, em `engine.js`.
- **Pessoas por grupo:** 12 na Avanade, 4 na Involves e 5 na Flutter, os tamanhos de time que já estão no site.
- **Involves:** o destaque é "0 → 1", forma usada no site, com o texto da spec logo abaixo.
- **Etiquetas da Wine:** recortes da própria página de produto. Nenhum texto foi inventado.
- **Contagem do R$ 1 milhão:** os valores intermediários são só animação. O valor parado é o da spec.
- **Rótulos das salas:** nome do cliente e setor, como nas páginas das histórias.
- **Sobre as telas:** os textos dentro das imagens continuam em português na versão em inglês.

## Leitura e acessibilidade

- Cada resultado fica parado por 2 segundos ou mais.
- Contraste medido pixel a pixel contra o fundo de cada texto, em 21 instantes. No pior 1% dos pixels, a menor razão foi 3,5:1, em texto grande (o mínimo AA nesse caso é 3:1).
- Com `prefers-reduced-motion`, a página mostra o quadro do conjunto e a lista de resultados em texto. A mesma lista atende leitores de tela.
- O protótipo tem botão de pausa com foco visível e alvo de 44px.
- Desktop e celular: o quadro se ajusta à largura. Em 390px os rótulos pequenos ficam ilegíveis, o que reforça a versão vertical como próxima etapa.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `prototipo/index.html` | Página, `window.seek(segundos)`, `window.DURATION` e reprodução |
| `prototipo/engine.js` | Câmera, telas em perspectiva, luz, texto e números |
| `prototipo/cenas.js` | As nove cenas e as passagens do fio |
| `prototipo/textos.js` | Textos em português e inglês |
| `prototipo/trilha.py` | Trilha original, sintetizada com numpy |
| `prototipo/exportar.js` | Exportação dos quadros |

Para assistir: abra `prototipo/index.html`. `?lang=en` troca o idioma e `?t=20` começa em 20 segundos. O protótipo toca sem som.

## Como exportar

Leva cerca de 9 minutos de quadros e 4 de montagem em quatro núcleos. Se a exportação for interrompida, rode de novo: quadros prontos são pulados. Depois de mudar o código, apague a pasta de quadros.

```bash
cd docs/iniciativas/2026-12-28-video-de-impacto/prototipo
NODE_PATH=$(npm root -g) node exportar.js /tmp/video/frames pt   # ou en
python3 trilha.py /tmp/video/t.wav
cd /tmp/video
VF="scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p"
CO="-c:v libx264 -preset slow -profile:v high -aq-mode 3 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -b:v 5900k -maxrate 18M -bufsize 24M"
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -vf "$VF" $CO -pass 1 -an -f null /dev/null
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -i t.wav -vf "$VF" -af "volume=-2.1dB,alimiter=limit=0.84:level=false" $CO -pass 2 -c:a aac -b:a 192k -ar 48000 -t 75 -movflags +faststart video.mp4
```

A montagem usa duas passagens com taxa fixa porque a qualidade constante (crf 16) passaria do limite de 60 MB. O desfoque de movimento vem da média de 8 subquadros por quadro.
