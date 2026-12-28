# Design: vídeo de impacto

Filme de 89 segundos, dez cenas, 1920x1080, 30 quadros por segundo. O vídeo exportado não fica no repositório.

## Conceito

Um fio de luz atravessa o filme inteiro. Coral é complexidade, menta é valor, e cada sala repete essa passagem: começa coral e termina menta quando o resultado aparece. O fio é um único traço de 420 pontos. Nas trocas de cena ele se deforma de um desenho para o outro (linha, corredor, onda, garrafa, feixe, estrada, mapa, rede de pessoas, planta, seta), por isso não há corte.

## Cenas

| Cena | Movimento principal | Passagem para a próxima |
| --- | --- | --- |
| 1. O emaranhado | 66 fios em 3D crescem, a câmera gira e recua. Em 6 s tudo congela e só a câmera avança | As pontas puxam o nó até virar linha |
| 2. A tese | A luz corre pela linha e as letras nascem dela: a frase para cima, "valor." para baixo | A câmera corre para a direita e a linha dobra em corredor |
| 3. Flutter | 620 pontos se acumulam na porta. Cada celular que sobe libera mais pontos | A câmera atravessa os celulares e a porta. O número ocupa a tela |
| 4. Santander Way | Cinco linhas e cinco telas, vista explodida, um aparelho. Recuo até um campo de milhares | Mergulho no campo. O fio sobe e vira garrafa |
| 5. Wine | A página abre como janela a partir da garrafa. Etiquetas se ligam ao perfil | A página sai pela direita e o fio se parte em 46 linhas soltas |
| 6. GetNinjas | Linhas corais entram, viram e saem sem se encontrar. A vitrine sobe, a câmera chega perto e a negociação acontece mensagem a mensagem. Na aprovação os fios se ligam em menta, a câmera recua, quatro peças se encaixam no aparelho, e as linhas viram um feixe menta que liga clientes e profissionais | O aparelho recua até o ponto de fuga e o feixe se abre nas pistas da estrada |
| 7. Futuro | Estrada em velocidade, central multimídia curva, placas que chegam e passam | A câmera sobe. A estrada vira mapa, e os nós do mapa viram pessoas |
| 8. Times | 21 pontos soltos se organizam em grupos de 12, 4 e 5 | Recuo de uma vez: a cena inteira vira a sala "Times" |
| 9. O conjunto | Planta com sete salas em perspectiva: quatro ao fundo e três à frente, com o fio passando por elas na ordem do filme | Pisos se dobram em três cartões. Wine e GetNinjas dividem a capa do terceiro |
| 10. O convite | Os três cartões do site, com avanço lento da câmera | O fio termina em seta para baixo |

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
- **Placa, sala em planta, peça de encaixe e moldura de aparelho:** existem só no filme.

**Proposta para o design system, se o Gabriel aprovar:** incluir `--coral` `#E8743B` como cor de complexidade, restrita a ilustração e movimento, sempre em par com `--mint`. Não usar em botão nem em texto pequeno.

## Decisões

- **Marca da casa de apostas:** coberta com a cor de fundo na textura, antes de qualquer uso, então vale para telas inclinadas e miniaturas. No rodapé, a frase inteira foi coberta, porque sem a marca ela ficaria pela metade. A chave é `HIDE_BET_BRAND`, em `engine.js`.
- **Pessoas por grupo:** 12 na Avanade, 4 na Involves e 5 na Flutter, os tamanhos de time que já estão no site.
- **Involves:** o destaque é "0 → 1", forma usada no site, com o texto da spec logo abaixo.
- **Etiquetas da Wine:** recortes da própria página de produto. Nenhum texto foi inventado.
- **Contagem do R$ 1 milhão:** os valores intermediários são só animação. O valor parado é o da spec.
- **Rótulos das salas:** nome do cliente e setor, como nas páginas das histórias.
- **Sobre as telas:** os textos dentro das imagens continuam em português na versão em inglês.

## Segunda versão

Pedido do Gabriel: incluir a GetNinjas e trocar a frase dos times.

- **"Estimado" preso ao 15%:** a legenda entra antes do número e sai depois dele, então o 15% não aparece sozinho em nenhum quadro.
- **Peças de encaixe:** nomes do texto da spec (anúncio, negociação, pagamento, realização), com o inglês já usado na página da história. Ícones no traço dos ícones do site.
- **Pontos nas pontas do feixe:** a mesma forma das pessoas na cena dos times. Coral de um lado, menta do outro.
- **"Às vezes, o valor ainda não existe.":** entra enquanto o feixe vira estrada e fica completa por 1,86 s. As placas da Volkswagen e o número do BV chegam meio segundo depois e mantêm 2 s ou mais.
- **"Eu construo junto com os times.":** ajustada a 1660 px de largura e reduzida a 52% no topo. Os fios das pessoas começam mais abaixo e há um escurecimento atrás da frase enquanto ela sobe.
- **Planta com sete salas:** o fundo vai da esquerda para a direita (Flutter, Santander Way, Wine, GetNinjas) e a frente volta (Volkswagen, BV, Times).
- **Mais coral na segunda metade:** só nas luzes de fundo, da GetNinjas até a planta.
- **Tempo no código:** as cenas 7 a 10 contam o tempo menos 8 segundos (`LATE`, em `cenas.js`). A trilha usa o mesmo recurso (`S`, em `trilha.py`).

## Terceira versão

Pedido do Gabriel: simular a negociação da plataforma na cena da GetNinjas. A cena passou de 8 para 14 segundos e o resto andou 6.

| Instante | O que aparece |
| --- | --- |
| 45,1 a 45,9 s | A câmera chega perto. A frase sai por trás do aparelho |
| 45,6 s | "Quero pintar meu portão." |
| 46,7 s | "Faço por R$ 480, em 2 dias.", depois de meio segundo de digitação |
| 47,8 s | "Com a tinta inclusa?" |
| 48,9 a 49,4 s | A conversa rola, o cartão sobe e os valores rolam até R$ 600 |
| 50,5 s | Toque em "Aprovar". Em 50,7 s, "Valor aprovado" está completo |
| 51,7 a 52,3 s | A câmera recua. As peças e os números entram nos tempos da segunda versão, mais 6 s |

- **Interface em código:** azul, amarelo, losangos, cartões brancos e botão escuro vêm de `getninjas-tela-negociacao.webp`. São cores do produto do cliente, só para esta tela, e não entram no design system. O estado aprovado usa `--mint`, para ligar a tela à linguagem do filme.
- **Letra:** 48 px nos balões, 44 px nas linhas do cartão, 54 px no total, no quadro de 1920x1080. A perspectiva aumenta um pouco esses tamanhos.
- **Profundidade:** balões, avatares e cartão ficam em planos à frente do aparelho e passam da borda dele. No recuo, voltam para dentro da tela.
- **Quem fala:** cliente à direita, em azul com avatar amarelo; profissional à esquerda, em branco com avatar azul; agente no cartão, com o losango azul. Avatares são silhuetas, sem foto nem nome.
- **Fios:** os da direita respondem ao cliente e os da esquerda ao profissional. Um pulso corre da borda ao aparelho durante a digitação, e cada mensagem aproxima o lado que falou. A linha no topo da conversa repete essa aproximação.
- **Aprovação:** um anel e uma onda menta saem do aparelho uma vez só, sem clarão repetido.
- **Rótulo:** "SIMULAÇÃO DA NEGOCIAÇÃO" fica em segunda linha, maior e em branco, do começo da conversa até o recuo.
- **Valores intermediários da rolagem:** são só animação. Os valores parados são os da spec.
- **Tempo no código:** a negociação está em `negociacao.js` e vale de 44,7 a 53 s. Depois dela, `frame()` desconta 6 segundos (`NSH`) e o resto roda como na segunda versão.
- **Trilha:** estalos na digitação, uma nota dupla por mensagem, escala curta na rolagem e acorde na aprovação.

## Leitura e acessibilidade

- Cada resultado fica parado por 2 segundos ou mais.
- Contraste medido pixel a pixel contra o fundo de cada texto, em 21 instantes da primeira versão e 20 das cenas novas ou alteradas. No pior 1% dos pixels, a menor razão foi 3,5:1, em texto grande (o mínimo AA nesse caso é 3:1).
- Com `prefers-reduced-motion`, a página mostra o quadro do conjunto e a lista de resultados em texto. A mesma lista atende leitores de tela e inclui a negociação, identificada como simulação e com o nome de quem fala.
- O protótipo tem botão de pausa com foco visível e alvo de 44px.
- Desktop e celular: o quadro se ajusta à largura. Em 390px os rótulos pequenos ficam ilegíveis, o que reforça a versão vertical como próxima etapa.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `prototipo/index.html` | Página, `window.seek(segundos)`, `window.DURATION` e reprodução |
| `prototipo/engine.js` | Câmera, telas em perspectiva, luz, texto e números |
| `prototipo/cenas.js` | As dez cenas e as passagens do fio |
| `prototipo/negociacao.js` | Negociação simulada: aparelho, balões, cartão, fios e relógio |
| `prototipo/textos.js` | Textos em português e inglês |
| `prototipo/trilha.py` | Trilha original, sintetizada com numpy |
| `prototipo/exportar.js` | Exportação dos quadros |

Para assistir: abra `prototipo/index.html`. `?lang=en` troca o idioma e `?t=20` começa em 20 segundos. O protótipo toca sem som.

## Como exportar

Leva cerca de 12 minutos de quadros e 4 de montagem em quatro núcleos. Se a exportação for interrompida, rode de novo: quadros prontos são pulados. Depois de mudar o código, apague a pasta de quadros.

```bash
cd docs/iniciativas/2026-12-28-video-de-impacto/prototipo
NODE_PATH=$(npm root -g) node exportar.js /tmp/video/frames pt   # ou en
python3 trilha.py /tmp/video/t.wav
cd /tmp/video
VF="scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p"
CO="-c:v libx264 -preset slow -profile:v high -aq-mode 3 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -b:v 5000k -maxrate 18M -bufsize 24M"
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -vf "$VF" $CO -pass 1 -an -f null /dev/null
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -i t.wav -vf "$VF" -af "volume=-2.1dB,alimiter=limit=0.84:level=false" $CO -pass 2 -c:a aac -b:a 192k -ar 48000 -t 89 -movflags +faststart video.mp4
```

A montagem usa duas passagens com taxa fixa porque a qualidade constante (crf 16) passaria do limite de 60 MB. O desfoque de movimento vem da média de 8 subquadros por quadro; de 44,7 a 53 s foram 16, porque o texto se move mais rápido.

A terceira versão reaproveitou os quadros da segunda: até o 1340 com o mesmo número, e do 1590 em diante com 180 a mais. Só o trecho da negociação foi renderizado: `node exportar.js <pasta> pt 16 4 44.7 53`.
