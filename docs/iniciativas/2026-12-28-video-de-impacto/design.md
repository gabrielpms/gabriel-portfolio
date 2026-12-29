# Design: vídeo de impacto

Filme de 126,5 segundos, doze cenas, 1920x1080, 30 quadros por segundo. O vídeo exportado não fica no repositório.

## Conceito

Um fio de luz atravessa o filme inteiro. Coral é complexidade, menta é valor, e cada sala repete essa passagem: começa coral e termina menta quando o resultado aparece. O fio é um único traço de 420 pontos. Nas trocas de cena ele se deforma de um desenho para o outro (linha, corredor, onda, garrafa, feixe, estrada, mapa, ponto de costura, rede de pessoas, planta, seta), por isso não há corte.

## Cenas

| Cena | Movimento principal | Passagem para a próxima |
| --- | --- | --- |
| 1. O emaranhado | 66 fios em 3D crescem, a câmera gira e recua. Em 6 s tudo congela e só a câmera avança | As pontas puxam o nó até virar linha |
| 2. A tese | A luz corre pela linha e as letras nascem dela: a frase para cima, "valor." para baixo | A câmera corre para a direita e a linha dobra em corredor |
| 3. Flutter | 620 pontos se acumulam na porta, que vira celular. Quatro ações: e-mail que vira rosto, verificação que separa os caminhos, passos que se encaixam, Face ID que acende sete dias | O anel sai pela esquerda e o fio vira uma das cinco linhas |
| 4. Santander Way | Cinco linhas e cinco telas, vista explodida, um aparelho. Recuo até um campo de milhares | Mergulho no campo. O fio sobe e vira garrafa |
| 5. Wine | A página abre como janela a partir da garrafa. Etiquetas se ligam ao perfil | A página sai pela direita e o fio se parte em 46 linhas soltas |
| 6. GetNinjas | Linhas corais entram, viram e saem sem se encontrar. A vitrine sobe, a câmera chega perto e a negociação acontece mensagem a mensagem. Na aprovação os fios se ligam em menta, a câmera recua, quatro peças se encaixam no aparelho, e as linhas viram um feixe menta que liga clientes e profissionais | O aparelho recua até o ponto de fuga e o feixe se abre nas pistas da estrada |
| 7. Futuro | Estrada em velocidade e a central curva apagada. O fio vira o anel que lê o rosto, as camadas da central chegam uma a uma, o celular pergunta e o carro esfria. As placas passam | A câmera mergulha no mapa, que ganha altura e vira a rua do Banco BV |
| 7b. Banco BV | O banco no escuro e o "%" na mão do vendedor. O "%" se abre em quatro módulos em volta do cliente. Um carro acende cinco marcos | Cada módulo se separa em frente e placa, e as oito peças giram e viram cartas |
| 8. Coops | As cartas embaralham, abrem em leque e são distribuídas na mesa. Uma luz lê as cinco, o fio as costura, elas se fundem e voltam como parecer. Três decks se formam | Os decks se desfazem em pontos, que viram as pessoas |
| 9. Times | 21 pontos soltos se organizam em grupos de 12, 4 e 5 | Recuo de uma vez: a cena inteira vira a sala "Times" |
| 10. O conjunto | Planta com oito salas em perspectiva: quatro ao fundo e quatro à frente, com o fio passando por elas na ordem do filme | Pisos se dobram em três cartões. Wine e GetNinjas dividem a capa do terceiro; Coops e Volkswagen, a base |
| 11. O convite | Os três cartões do site, com avanço lento da câmera | O fio termina em seta para baixo |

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

## Quarta versão

Pedido do Gabriel: a Coops no filme, falando de IA, com os componentes animados. A cena ocupa 66 a 78 s e o resto andou 12.

| Instante | O que aparece |
| --- | --- |
| 65,7 a 66,6 s | Os oito nós do mapa do BV levantam, giram e pousam como cartas em dois montes |
| 66,5 a 67,7 s | Embaralham e abrem em leque. A frase entra e fica completa de 67,45 a 69,34 s |
| 69,2 a 69,9 s | A carta da iniciativa salta do leque, dá uma volta e cai na mesa |
| 69,7 a 71,1 s | Quatro cartas de contexto são lançadas e viram uma a uma. Grupo completo de 71,10 a 72,30 s |
| 72,2 s | Toque em "Analisar com o meu Claude". O botão se fecha num fio de luz |
| 72,3 a 73,45 s | A luz varre a mesa, o fio costura as cinco cartas, elas convergem e se fundem |
| 73,5 a 74,6 s | Saem quatro cartas novas, que viram em sequência. Grupo completo de 74,60 a 75,62 s |
| 75,6 a 76,5 s | As cartas formam três decks. O resultado fica completo de 76,53 a 78,56 s |
| 77,9 a 78,9 s | Os decks se quebram em peças pequenas, que se juntam nos 21 pontos da cena dos times |

- **Cartas em código:** cor, cantos, ícone de linha no alto, rótulo em mono, título, régua e camadas atrás do deck vêm das telas da Coops. As cores ficam só nas cartas e no botão, e não entram no design system do portfólio.
- **Verso:** as telas não mostram o verso das cartas. Ele foi criado com o fundo quase preto da Coops, contorno lilás e os quadradinhos coloridos que já aparecem nas cartas de time e de produto.
- **Letra:** Inter nos títulos, para ficar no sistema do portfólio. No quadro de 1920x1080, os títulos em leitura medem de 44 a 62 px nas cartas da mesa, de 53 a 58 px no parecer e de 43 a 48 px nos decks.
- **Barras no lugar do texto pequeno:** o corpo das cartas é só um desenho. Nenhum texto, número ou nota foi acrescentado.
- **Física:** cada carta tem espessura, sombra que se afasta com a altura, reflexo durante o giro e assentamento no pouso. Os pousos sacodem as vizinhas e acendem a malha de pontos da mesa, e a carta que passa por cima levanta as que já pousaram.
- **Leitura da IA:** o ponto passa por furos nas cartas e continua preso a elas quando convergem. O fio passa de coral a menta na frente da luz. A fusão tem um clarão só.
- **Resultado:** "3 áreas" em destaque e o resto em legenda, como nas outras salas.
- **Planta:** a frente passou a Volkswagen, Banco BV, Coops e Times, da direita para a esquerda. Na dobra, a Coops cruza na frente do BV, porque a história dela está em "Comunidade e experimentação".
- **Correções na passagem para a planta e no fim:** havia um salto de 20 px em 87,7 s e um escurecimento leve do fundo em 95,4 s, herdados das versões anteriores.
- **Tempo no código:** a cena está em `coops.js` e vale de 65,7 a 79,6 s. Depois dela, `frame()` desconta mais 12 segundos (`COSH`).
- **Trilha:** estalos secos nas cartas, crescendo na leitura, acorde na fusão e acento no resultado.

## Quinta versão

Pedido do Gabriel: animar a interface da Volkswagen. A cena 7 ganhou 7 segundos e o resto andou junto.

| Instante | O que aparece |
| --- | --- |
| 55,8 a 58,6 s | Estrada e frase, completa de 56,7 a 58,6 s. A central sobe apagada, só com os contornos e o reflexo da estrada no vidro |
| 58,4 a 59,2 s | A câmera chega perto do perfil. O fio sai da estrada e dá uma volta e meia no retrato |
| 58,95 a 59,7 s | A leitura desce pelo rosto e devolve a cor à foto. O anel passa de coral a menta e "Ricardinho" aparece |
| 59,8 a 60,4 s | O carro acende da frente para trás: faróis, bancos um a um e lanternas |
| 60,4 a 62,3 s | Viagem, mapa, coins, convite, música e barra chegam de distâncias diferentes. A câmera corre da esquerda para a direita |
| 62,7 a 63,5 s | O carro sai do painel e o celular da Camila sobe ao lado |
| 64,0 a 65,56 s | A pergunta fica completa até o toque em "Sim" |
| 65,66 a 66,3 s | O fio corre do celular ao carro, o ar atravessa a cabine e 29°C vira 21.5° |
| 66,2 a 67,0 s | O celular desce, o carro volta para o painel, já frio, e as placas chegam |
| 67,03 a 69,08 s | 91 e 55 completos, com a central viva embaixo |
| 68,95 a 70,0 s | A câmera mergulha no mapa e a rota vira o caminho do BV |

- **Central em camadas:** cada painel é uma textura própria num cilindro raso, com sombra no vidro que se afasta enquanto ele está solto. A central parada foi abandonada.
- **O que é foto:** carro, dois retratos, moeda e ícones da barra vêm das imagens do site. O resto é desenhado em código, em Inter.
- **`nivus-recorte.webp`:** recorte do carro com fundo transparente. Junta a frente de `volkswagen-app-carro.webp` com a traseira de `volkswagen-central-multimidia.webp`, porque na primeira um aviso cobre a traseira.
- **Luz da estrada:** riscos descem pelo vidro a partir do ponto de fuga, e faixas largas correm do centro para os lados, coral à esquerda e menta à direita. Não há piscada.
- **Fio:** estrada, anel de leitura, rota do mapa, volta em torno do carro, rota de novo e mapa do BV, sem interrupção. A rota tem o mesmo desenho do caminho do BV em miniatura, por isso a passagem é só crescimento.
- **21,5°:** é a temperatura que já aparece na barra da central. Vírgula em português, ponto em inglês.
- **Letra:** a pergunta mede 62 px no quadro de 1920x1080 em português e 58 px em inglês.
- **Textos ajustados:** "as 7h" virou "às 7h" e "Levar crianças escola" virou "Levar crianças à escola". Subtítulos pequenos da viagem, "Enjoy the life", "Status do veículo", o relógio da música e o horário da agenda saíram, porque não daria para ler.
- **Capa, música e artista:** no lugar há um equalizador abstrato, no tempo da trilha. A imagem original não é mais desenhada inteira em nenhum ponto. Isso corrigiu também a planta e um fragmento da cena 1, onde parte do nome da música aparecia desde a primeira versão.
- **Cores do produto:** azul, roxo e laranja das telas da Volkswagen ficam só nesta cena e não entram no design system.
- **Inglês:** saudação, pergunta e botões mudam de idioma. O resto da central segue em português, como nas imagens.
- **Tempo no código:** a cena está em `central.js` e vale de 55,7 a 70,4 s. Depois dela, `frame()` desconta 7 segundos (`VWSH`). Os instantes das seções anteriores deste documento são os de cada versão.
- **Trilha:** a batida para na leitura, que tem um som agudo que sobe. Cada camada tem um toque grave curto. O ar-condicionado é um sopro com acorde. Da Coops em diante, só deslocamento.

**Ajustes do QA (2026-12-29):** "Um só produto." entra em 28,0 s e sai a partir de 30,4 s, completa por cerca de 1,8 s, com o +30% nos mesmos tempos. O rótulo da Volkswagen subiu de y 82 para 46, para não encostar no retrato. Foram renderizados de novo os quadros 838 a 930 e 1700 a 2081 nos dois idiomas e 2887 a 3031 em português; a trilha não mudou.

## Sexta versão

Pedido do Gabriel: contar a Flutter como uma série de ações, com os números novos. A cena vale de 13 a 35 s e o resto andou 10.

| Instante | O que aparece |
| --- | --- |
| 13,7 a 16,7 s | Corredor cheio e a frase da abertura. A porta cresce e vira o celular |
| 17,0 a 21,8 s | O envelope se desfaz em pontos, que formam a malha de um rosto. A leitura desce, o escudo confirma e entra −83% |
| 21,8 a 26,5 s | Em cada cem pontos, 17 já têm conta e batem em "Criar conta". Em 23,7 s o nó central acende e leva cada um ao seu cartão |
| 26,5 a 31,5 s | Quatro passos soltos se encaixam no trilho. A cada encaixe o relógio cai, de 2min45s a 1min35s. Entram +24% e +13% |
| 31,5 a 35,0 s | A tela "Encontramos sua conta" chega e cresce. Em 32,3 s ela escurece e o Face ID surge. Leitura de 32,7 a 33,1 s, confirmação em 33,25 s. A câmera recua e sete arcos se acendem em volta, até 34,4 s |
| 35,0 a 36,3 s | Passagem para o Santander |

- **Uma câmera só:** corre para a direita de um momento ao outro. O fio vira anel do rosto, caminho, trilho e anel dos sete dias. Cada momento começa coral e termina menta.
- **Rosto:** superfície calculada por fórmula, só linhas e pontos. Nenhuma foto.
- **Biometria:** tela do site (`flutter-acesso-conta-encontrada.webp`) com a marca coberta em cima e embaixo, preto a 50% e o componente do Face ID redesenhado em código nas medidas da captura (468 px, no centro, sobre a tela desfocada), para poder se mexer. Nenhuma imagem nova no protótipo. O componente mede 245 px na leitura e 135 px depois do recuo. A tela continua em português na versão em inglês.
- **Interface:** os outros aparelhos, cartões e ícones são desenhados em código e fictícios. Os quatro passos levam recortes das capturas do site, escolhidos longe da marca.
- **Letra:** números de 210 a 252 px (138 px na linha dos três), legendas de 47 a 58 px. Texto dentro da área livre das fusões da página, inclusive o rótulo, que nesta cena fica em y 214.
- **Tempo de leitura:** o menor é o do +13%, 2,1 s.
- **Tempo no código:** a cena está em `acesso.js` e vale de 13 a 36,3 s. Depois dela, `frame()` desconta 10 segundos (`FLSH`); na trilha, `B`. Os instantes das seções anteriores são os de cada versão.
- **Quadros:** até o 389, os da quinta versão; do 1089 em diante, os mesmos com 300 a mais. Só o meio foi renderizado: `node exportar.js <pasta> pt 16 4 13 36.3`. Com o Face ID e a nota 4,85, foram refeitos os quadros 950 a 1082 (16 subquadros) e 3044 a 3158 (8), nos dois idiomas, e a trilha de 32 a 34,5 s.

## Sétima versão

Pedido do Gabriel: uma cena mais atrativa para o Banco BV. Ela vale de 79,3 a 91,8 s e o resto andou 8,5.

| Instante | O que aparece |
| --- | --- |
| 79,3 a 80,8 s | A rota da central vira a rua. As quadras do mapa ganham altura e a câmera desce até a concessionária |
| 81,3 a 83,1 s | Frase da liderança completa. Banco, concessionária e cliente identificados. O fio sai do banco e só chega ao cliente passando pelo vendedor |
| 83,1 a 84,2 s | O "%" voa até o cliente e se abre em quatro módulos. A loja recolhe, o vendedor some e o banco se acende |
| 84,4 a 86,3 s | "Da taxa de juros ao ecossistema." completa. As placas encaixam e o fio dá a volta no cliente, sem intermediário |
| 87,05 a 88,65 s | Cinco marcos, um a cada 0,4 s, no instante em que o carro passa por eles |
| 87,6 a 91 s | "5 anos", o orçamento, que para no previsto e passa dele em 88 s, e "2,5 meses" |
| 91,2 a 91,8 s | Passagem para a Coops |

- **Módulos:** nomes e cores de `bv-ecossistema.webp`, com a cor escurecida atrás do título, para o branco ter contraste. Conversa, cotação, simulação de parcela e fidelidade são animações sem nenhum valor. O nome é "Fideliza BV", como na imagem e na página. Em inglês, os nomes são os da página da história.
- **Desenho em código:** banco, loja, carro e pessoas são sólidos simples e silhuetas, sem rosto e sem marca. A imagem do mapa saiu do filme.
- **Palavras a mais:** "Banco", "Concessionária" e "Cliente", para a cena ser entendida sem som.
- **Marcos:** numerados de 1 a 5, sem ligar módulo a ano, porque a história não diz essa ordem.
- **Letra:** frases de 92 a 138 px, números de 126 px, legendas de até 47 px, nomes dos módulos perto de 42 px. Tudo fora das faixas de fusão.
- **Planta:** a sala do BV mostra o cliente e os quatro módulos.
- **Tempo no código:** a cena está em `bv.js`. O começo é montado por `frameVW()` e o fim por `frameCoops()`. Depois dela, `frame()` desconta 8,5 segundos (`BVSH`); na trilha, `B`.
- **Quadros:** até o 2367, os da sexta versão; do 2778 em diante, os mesmos com 255 a mais. Foram renderizados 2368 a 2777 (16 subquadros) e 3435 a 3591 (planta, 8).

## Leitura e acessibilidade

- Cada resultado fica parado por 2 segundos ou mais.
- Contraste medido pixel a pixel contra o fundo de cada texto, em 21 instantes da primeira versão e 20 das cenas novas ou alteradas. No pior 1% dos pixels, a menor razão foi 3,5:1, em texto grande (o mínimo AA nesse caso é 3:1).
- Com `prefers-reduced-motion`, a página mostra o quadro do conjunto e a lista de resultados em texto. A mesma lista atende leitores de tela e inclui a negociação, identificada como simulação e com o nome de quem fala, e o conteúdo das cartas da Coops, identificado como fictício. A interface da Volkswagen entra como descrição do que acontece, com a pergunta e a resposta.
- O protótipo tem botão de pausa com foco visível e alvo de 44px.
- Desktop e celular: o quadro se ajusta à largura. Em 390px os rótulos pequenos ficam ilegíveis, o que reforça a versão vertical como próxima etapa.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `prototipo/index.html` | Página, `window.seek(segundos)`, `window.DURATION` e reprodução |
| `prototipo/engine.js` | Câmera, telas em perspectiva, luz, texto e números |
| `prototipo/cenas.js` | As cenas e as passagens do fio |
| `prototipo/acesso.js` | Flutter: rosto, fluxo, passos, biometria, textos e relógio |
| `prototipo/negociacao.js` | Negociação simulada: aparelho, balões, cartão, fios e relógio |
| `prototipo/coops.js` | Coops: mesa, cartas, leitura da IA, decks e relógio |
| `prototipo/central.js` | Volkswagen: painel curvo, camadas, carro, celular, placas e relógio |
| `prototipo/bv.js` | Banco BV: rua, módulos, marcos, textos e relógio |
| `prototipo/nivus-recorte.webp` | Recorte do carro usado na central |
| `prototipo/textos.js` | Textos em português e inglês |
| `prototipo/trilha.py` | Trilha original, sintetizada com numpy |
| `prototipo/exportar.js` | Exportação dos quadros |

Para assistir: abra `prototipo/index.html`. `?lang=en` troca o idioma e `?t=20` começa em 20 segundos. O protótipo toca sem som.

## Como exportar

Leva cerca de 14 minutos de quadros e 4 de montagem em quatro núcleos. Se a exportação for interrompida, rode de novo: quadros prontos são pulados. Depois de mudar o código, apague a pasta de quadros.

```bash
cd docs/iniciativas/2026-12-28-video-de-impacto/prototipo
NODE_PATH=$(npm root -g) node exportar.js /tmp/video/frames pt   # ou en
python3 trilha.py /tmp/video/t.wav
cd /tmp/video
VF="scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p"
CO="-c:v libx264 -preset slow -profile:v high -aq-mode 3 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -b:v 4180k -maxrate 18M -bufsize 24M"
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -vf "$VF" $CO -pass 1 -an -f null /dev/null
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -i t.wav -vf "$VF" -af "volume=-2.1dB,alimiter=limit=0.84:level=false" $CO -pass 2 -c:a aac -aac_coder fast -aac_pns 0 -b:a 192k -ar 48000 -t 126.5 -movflags +faststart video.mp4
```

A montagem usa duas passagens com taxa fixa porque a qualidade constante (crf 16) passaria do limite de 70 MB. O desfoque de movimento vem da média de 8 subquadros por quadro; de 13 a 36,3 s, de 54,7 a 63 s, de 65,7 a 80,4 s e de 82,7 a 96,6 s foram 16, porque há texto ou cartas em movimento rápido.

A terceira versão reaproveitou os quadros da segunda: até o 1340 com o mesmo número, e do 1590 em diante com 180 a mais. Só o trecho da negociação foi renderizado: `node exportar.js <pasta> pt 16 4 44.7 53`.

A quarta versão reaproveitou os quadros da terceira: até o 1970 com o mesmo número, e do 2388 ao 2630 com 360 a mais. Foram renderizados a Coops (`node exportar.js <pasta> pt 16 4 65.7 79.6`) e a planta até o fim (`node exportar.js <pasta> pt 8 4 87.7 101`).

A quinta versão renderizou de novo tudo que não tinha quadro guardado: do começo a 44,7 s, de 53 s a 55,7 s, de 70,4 a 72,7 s, e de 86,6 s ao fim, com 8 subquadros, e a Volkswagen com 16 (`node exportar.js <pasta> pt 16 4 55.7 70.4`). Vieram da quarta versão a negociação, com o mesmo número, e a Coops, com 210 quadros a mais.

**Som nos arquivos do site:** usar `-c:a aac -aac_coder fast -aac_pns 0 -b:a 160k`. Com o padrão do ffmpeg a 112k, a codificação criava um estalo em 91,2 s que não existe na trilha.
