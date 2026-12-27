# Design: Volkswagen

Base: `cases/banco-bv.html` publicado, com as mesmas classes, CSS, JS e ampliação. Aqui está só o que muda. Textos dos capítulos não mudam. "Já existe" indica chave presente no `EN` da página. Não há componente nem token novo.

Arquivos: 5, cerca de 630 KB.

| Lugar | Bloco | Fundo | Imagem | Trecho no celular (`--iw --x --y --w --h`) |
| --- | --- | --- | --- | --- |
| Abertura | `.panel.ink.open`, `.tile.solo` com `.cut.part`, sem `loading="lazy"` | escuro | `volkswagen-central-multimidia.webp` | 1310 9 36 323 495 |
| Capítulo 03 | só texto; remover a figura, que subiu para a abertura | | | |
| M.01 | `.plain` | | | |
| M.02 | `.plain` | | | |
| M.03 | `.full.wide` com dois `.stage`, um por persona, e uma legenda só, depois do segundo | `.s-tint` | `volkswagen-jornada-camila.webp`, `volkswagen-jornada-ricardinho.webp` | Camila: 1080 10 60 318 344. Ricardinho: 1080 10 6 318 344 |
| M.04 | `.text` | verde | | |
| M.05 | `.full`, duas telas desalinhadas; faixa horizontal no celular | `.s-tint` | `volkswagen-app-agenda.webp`, `volkswagen-app-carro.webp` | telas inteiras |

- **Celular, abertura:** o trecho é o cartão do motorista reconhecido, com o carro. A ampliação abre a central inteira.
- **Celular, jornadas:** o trecho é a persona, com o texto inteiro. A ampliação abre a jornada inteira, com "Aproximar".
- **M.03:** vão entre os dois `.stage` igual ao `gap` do `.mvt`. Cada um com o seu botão `.exp`.
- **Telas do app:** cantos retos no arquivo; o raio de 22px e a sombra são do `.shot img`. As duas têm a mesma proporção.

| Ordem na ampliação | Arquivo | Dimensões | Largura em 1440 | Largura em 390 |
| --- | --- | --- | --- | --- |
| 0 | `volkswagen-central-multimidia.webp` | 2620x1216 | 1162 | 338, recorte |
| 1 | `volkswagen-jornada-camila.webp` | 2160x1180 | 813 | 314, recorte |
| 2 | `volkswagen-jornada-ricardinho.webp` | 2160x1214 | 813 | 314, recorte |
| 3 | `volkswagen-app-agenda.webp` | 1080x2166 | 320 | 280 |
| 4 | `volkswagen-app-carro.webp` | 1080x2166 | 320 | 280 |

Ampliação: 0 a 2 na variação horizontal (`.lbs.flat`), com "Aproximar"; 3 e 4 como tela de celular.

## Textos

| Uso | PT | EN |
| --- | --- | --- |
| `aria-label` da abertura | Imagem do projeto | Project image |
| Legenda da abertura e da ampliação 0 | Central multimídia do Nivus 2027: o VW Profile reconhece o motorista em um carro alugado. | Já existe |
| Legenda M.03 e ampliações 1 e 2 | Jornadas de duas personas usando o ecossistema: carro compartilhado e perfil reconhecido. | Journeys of two personas using the ecosystem: shared car and recognized profile. |
| Legenda M.05 e ampliações 3 e 4 | App VW: agenda do carro, sugestões do VW Care e status do veículo. | Já existe |
| Rótulo e título 0 | Central multimídia | Infotainment system |
| Título 1 | Jornada da Camila | Camila's journey |
| Título 2 | Jornada do Ricardinho | Ricardinho's journey |
| Título 3 | Agenda do carro | Car schedule |
| Título 4 | Status do veículo | Vehicle status |
| `alt` 0 | Central multimídia com o perfil do Ricardinho, a agenda da viagem, o mapa, a música e 5.000 VW Coins por conectar a conta a um novo carro | Infotainment system with Ricardinho's profile, the trip schedule, the map, music and 5,000 VW Coins for connecting the account to a new car |
| `alt` 1 | Jornada da Camila, 40 anos: compartilha o carro com o marido, o banco é ajustado para o perfil dela e a central mostra que a reconheceu | Journey of Camila, 40: she shares the car with her husband, the seat adjusts to her profile and the infotainment system shows it recognized her |
| `alt` 2 | Jornada do Ricardinho, 28 anos: aluga um carro para uma viagem e conecta a conta dele lendo um QR code | Journey of Ricardinho, 28: he rents a car for a trip and connects his account by scanning a QR code |
| `alt` 3 | Tela do app com a agenda da Camila, a sugestão de ligar o ar-condicionado e o aviso de pressão do pneu baixa | App screen with Camila's schedule, a suggestion to turn on the air conditioning and a low tire pressure alert |
| `alt` 4 | Tela do app com o carro visto de cima, o aviso de pressão do pneu e uma dica do VW Care para o dia de rodízio | App screen with the car seen from above, the tire pressure alert and a VW Care tip for the license plate restriction day |

A legenda antiga do M.03 ("...alertas e fidelidade") sai do `EN`. Os textos comuns da ampliação são os do Banco BV. O conteúdo das imagens fica em português também na versão em inglês.

## O que mudou em relação às capturas

- **Fonte:** textos em Noto Sans no lugar da fonte da Volkswagen, com a mesma largura de linha. Jornadas em Inter.
- **Central:** textos, ícones e controles redesenhados. Carro, mapa, capa da música e retrato vêm da captura, ampliados.
- **App:** cada tela termina antes dos cartões cortados. Saíram "Modo híbrido 500 km" e "Modo elétrico 8 km" na primeira, e os dois cartões do rodapé na segunda.
- **Jornadas:** uma imagem por persona, com os textos maiores e menos espaço vazio. Ordem, textos e ilustrações iguais aos da fonte. Saíram os QR codes, "Acesse o protótipo" e a coluna cortada à direita ("Reconhecimento de clientes especiais", "Programa de fidelidade" e "Recebendo alertas inteligentes").
- **Número 1** da jornada da Camila: na fonte, só a metade de baixo aparece. Foi redesenhado inteiro, porque a sequência segue com 2, 3 e 4.
- **QR code** da tela "Já tem seu VW Profile?": virou uma moldura vazia. O da ilustração da mão ficou liso.
- **Miniatura da central da Camila:** ficaram só os textos legíveis ou iguais aos da central grande e do app. Os demais saíram, e dois cartões pequenos sobre o mapa também.
