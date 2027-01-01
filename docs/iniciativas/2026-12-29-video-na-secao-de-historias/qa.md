# QA

## Rodada 5, reteste da posição ao atualizar, 2026-12-29: aprovado

Testado em Chromium (Playwright) no commit `813b7b2`, contra a `origin/main`, com atualização real em 390x844, 768x1024, 844x390 e 1440x900. As falhas 1 e 2 da rodada abaixo estão resolvidas. Só restam observações baixas.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA27 | passou | Nos quatro tamanhos, o vídeo toca do início ao atualizar em cada cartão, em "Rever vídeo", no meio do vídeo (estava em 50 s) e depois de rever e pular. |
| CA28 | passou | Voltar da história com e sem atualização antes: cartões, na mesma posição da `origin/main`, a partir do primeiro cartão, do terceiro e de "Conteúdo". Pelo link da história, também cartões. |
| CA29 | passou | Movimento reduzido: cartões e mesma posição, igual à `origin/main`. Economia de dados não foi repetida; passou na rodada anterior e a condição não mudou. |
| CA30 | passou | Na seção com os cartões abertos, o vídeo aparece inteiro e tocando. Em "Conteúdo" (dois pontos), "Contato" e fim da página, a mesma altura na janela, com até 2 px de diferença. Antes da seção, nada muda. Vale para duas atualizações seguidas, inclusive a segunda antes do fim da carga, e com `#contato`. Com `#impacto`, vai ao vídeo. |
| Rolar durante a carga | passou | Com a roda e com o teclado, a página obedece e não volta sozinha. |
| `sessionStorage` bloqueado | passou | O vídeo abre a seção e não há erro. Ver a observação 1. |
| Pular, fim, rever e console | passou | Funcionam depois de atualizar, sem erro no console e sem rolagem horizontal. |
| Tempo até o `load` em 1440 | sem piora | Primeira visita em `/#impacto`, vídeo tocando nas duas, 12 medições alternadas de cada: mediana de 1,65 s, contra 1,70 s na `origin/main`. As faixas se sobrepõem. DOM pronto em 87 ms nas duas. |

### Observações

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | 1. Com `sessionStorage` bloqueado, a posição não é guardada: em 390, atualizar no segundo cartão ainda cai em "Conteúdo", com o vídeo acima da tela. Configuração rara. | frontend, opcional |

Já existia na `origin/main`, com o mesmo resultado:

- Em 1440, com o vídeo na seção e a pessoa 200 px dentro de "Conteúdo", cada atualização desce a página 32 px.
- Em 844x390, abrir `/#impacto` mostra o título e só parte do vídeo, que não começa até a pessoa rolar. Atualizar ali dá no mesmo.

### Não testado e por quê

- Safari, iPhone e Firefox: não instalados. O Safari restaura a rolagem de outro jeito.
- Cache de voltar do navegador: não ativou no Chromium de teste.
- Barra de endereço que encolhe no celular: não simulada.

## Rodada 5: atualizar a página, 2026-12-29: reprovado

Testado em Chromium (Playwright) no commit `6bde9ff`, contra a `origin/main`, com atualização real da página, em 390 e 1440, pt e en. A regra nova funciona em todos os caminhos. Falha a posição: no celular, quem atualiza mais abaixo nos cartões cai fora da seção e não vê o vídeo.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA27 | falhou | O vídeo abre a seção e toca do início ao atualizar depois de pular, depois do fim, no meio (estava em 51 s), duas vezes seguidas, depois de "Rever vídeo" e vindo de uma história, inclusive em aba nova. Vale também com `sessionStorage` bloqueado, `#pt`, `#en` e `#impacto`. Com os cartões abertos no celular e a página rolada a partir do segundo cartão, o vídeo não toca. Ver a falha 1. |
| CA28 | passou | Vão direto aos cartões: voltar pelo navegador e pelo link da história, com e sem atualização antes, com e sem pular, e depois de recarregar a própria história. A aba original continua nos cartões. |
| CA29 | passou | Movimento reduzido e economia de dados: cartões antes e depois de atualizar, sem pedir o vídeo. |
| Abrir `/` de novo na mesma aba | passou | Por link e por endereço, depois de pular: cartões. |
| Controles | passou | "Rever vídeo" toca do início e "Pular vídeo" leva aos cartões, também depois de atualizar. Idioma e arquivo certos. |
| Cartões | passou | HTML, posição, medidas, altura e texto da página iguais aos da `origin/main` em 390 e 1440, pt e en. |
| Console | passou | Sem erro. |

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| alta | 1. Celular: a página muda de lugar ao atualizar. Em 390x844, pular o vídeo, rolar até o segundo ou o terceiro cartão e atualizar. A seção passa de 1.912 para 586 px, mas o navegador volta para a mesma rolagem: a pessoa cai em "Conteúdo" ou "Contato", com o vídeo acima da tela e parado. Começa quando o primeiro cartão já subiu cerca de 180 px da borda de cima. Quem estava lendo "Conteúdo" também perde o lugar: vai para o fim da página, cerca de 1.190 px adiante. Na `origin/main` a posição se mantém, porque a página volta com os cartões. | frontend |
| baixa | 2. Em 1440, com os cartões abertos, o vídeo toca e fica na tela, mas o título aparece 40 px mais alto depois de atualizar. Quem estava em "Conteúdo" vê a página 156 px mais abaixo. É a mesma causa, em escala pequena. | frontend |

Para a correção: depois que o navegador restaurar a rolagem, quem estava na seção deve ver o vídeo, e quem já tinha passado dela deve ficar no mesmo ponto da leitura.

Já existia na `origin/main`: ao atualizar, a página desce do topo até a posição anterior com rolagem animada, por cerca de um segundo.

### Não testado e por quê

- Cache de voltar do navegador (página restaurada sem recarregar): não ativou no Chromium de teste.
- Safari, iPhone e Firefox: não instalados. O Safari restaura a rolagem de outro jeito, então a falha 1 pode variar.
- Barra de endereço e botão de atualizar de um navegador com janela: simulados pelo Playwright.

## Rodada 4: cena do Banco BV, 2026-12-29: aprovado

Testado em Chromium (Playwright) no commit `bcdc443`, contra a `origin/main` e o filme da rodada 3. Só restam duas observações baixas.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA23 | passou | Os três momentos aparecem animados em pt e en, com os textos da spec, sem erro de língua nem mistura de idiomas. Os fatos são os da página do BV: mais de 12 anos, só a taxa, 5 anos, orçamento acima do previsto e 2,5 meses. Visto de 78 a 93 s em folhas de 6 quadros por segundo, com as passagens da Volkswagen e para a Coops. Sem corte nem salto. |
| CA24 | passou | Tempo completo na tela: frase do primeiro momento, 2,3 s; "Banco", "Concessionária" e "Cliente", 1,95 s; "Da taxa de juros ao ecossistema.", 2,2 s; 5 anos, orçamento e 2,5 meses, cerca de 2,9 s ou mais. Legível na página em 390 (vídeo com 374 px de largura) e fora das faixas de fusão. |
| CA25 | passou | Pessoas em silhueta, sem rosto, e nenhum dado pessoal. Os nomes dos quatro módulos já são legíveis no mapa publicado na página do BV; o conteúdo deles é só desenho. |
| CA26 | passou | 126,5 s e 3795 quadros nos quatro arquivos, com faststart. 540p com 12,5 MB; 720p com 23,0 e 23,1 MB. Rótulo com 2 minutos e 6 segundos em pt e en. O trecho fixo da máscara da Volkswagen (66,2 a 79,1 s) está ligado em 69 e 71 s e desligado em 62 e 82 s. |
| Som | passou | Do começo ao fim, -16,7 LUFS. Pico do arquivo 0,608 contra 0,601 da trilha. Maior diferença amostra a amostra, 0,23 em 92,28 s, por três amostras e sem passar da amplitude da música em volta: não é um estalo como o da rodada 3. |
| Planta "Conjunto" | passou | No lugar do mapa, o cliente e os quatro módulos, sem cobrir o rótulo "Banco BV". Os outros sete espaços e os números continuam iguais. |
| Resto do filme | passou | Quadro a quadro em baixa resolução e em 18 pontos vistos a olho, igual ao anterior fora da cena do BV e da planta. Nenhum quadro preto nem congelado. |
| Página | passou | Em 360, 390, 768, 844x390, 1440 e 1920, pt e en: arquivo certo, tocar, pular com o título parado, foco no primeiro cartão, sem rolagem horizontal e sem erro no console. Em 390 e 1440: som, tela cheia, fim e rever. Em 1440: teclado, movimento reduzido, economia de dados e erro de arquivo. |
| Idioma no meio da cena | passou | Em 390 e 1440, trocando em 82, 85 e 89 s, nos dois sentidos: o vídeo segue do mesmo ponto, tocando, com o arquivo e o rótulo do novo idioma. |
| Cartões | passou | Em 390 e 1440, pt e en: mesmo HTML, medidas e conteúdo das categorias que a `origin/main`. Só sobem 27 px em 1440 e 54 px em 390, por causa do texto curto aprovado na rodada 3. |

### Observações

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | 1. Aos 86,5 s, na saída, o cartão "Fideliza BV" encosta no ponto final de "ecossistema." por cerca de 0,1 s. A frase já foi lida. | designer, opcional |
| baixa | 2. Em 390, o rótulo pequeno do topo ("Banco BV · Financiamento de veículos") fica ilegível. É igual em todas as cenas do filme e já vinha de antes. | designer, opcional |

As falhas baixas 2, 3 e 4 da rodada 3 seguem abertas e opcionais. A falha 1, do estalo, está resolvida.

### Não testado e por quê

- Safari, iPhone e Firefox: não instalados.
- O som não foi ouvido por uma pessoa, só medido.
- Fluidez em aparelho real: não medida.

## Rodada 3: cena da Flutter e texto curto, 2026-12-29: aprovado com ressalvas

Testado em Chromium (Playwright) no commit `fd019ef`, contra a `origin/main`. Os critérios CA16 a CA22 passaram. Resta uma falha média no som, que vale corrigir antes de publicar, porque os arquivos ficam em cache por um ano.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA16 | passou | Os quatro momentos aparecem em pt e en com −83%, 17%, 2min45s, 1min35s, +24%, +13% e 7 dias, iguais aos da página da história. +46% e +37% não aparecem no vídeo. |
| CA17 | passou | Tempo completo na tela: −83%, 2,2 s; 17%, 3,6 s; "Antes, eram 2min45s", 3,1 s; +24%, 2,3 s; +13%, 2,1 s; 7 dias, 2,3 s; 4,85, 2,5 s. Legível em 390, sem corte nem erro de texto. |
| CA18 | passou | Marca ausente em todos os quadros dos cartões de passos e da tela da biometria, inclusive na entrada, no trecho claro e na saída. Topo e rodapé também foram vistos com o contraste ampliado. O rosto da validação é uma malha abstrata. |
| CA19 | passou | 540p com 11,1 MB; 720p com 21,1 e 21,2 MB; 118 s, 3540 quadros, faststart. Rótulo com 1 minuto e 58 segundos em pt e en. O trecho fixo da máscara liga e desliga nos instantes certos e o rótulo da Volkswagen fica legível. |
| CA20 | passou | Mesma tela da página da história, com escurecimento e Face ID. O componente aparece, lê e confirma sem salto. |
| CA21 | passou | 4,85 em pt e 4.85 em en; 4,18 não aparece. |
| CA22 | passou | Texto igual ao da spec, em duas linhas (três até 390). O vídeo começa 6px abaixo do texto, ou 12px no celular, sem faixa vazia entre os dois. |
| Emendas do vídeo | passou | Cena nova, biometria e times quadro a quadro ou em folhas, sem quadro preto nem salto. Depois de 36 s, só amostragem. |
| Som | com ressalva | Presente do começo ao fim, -16,4 LUFS. Ver a falha 1. |
| Página | passou | Em 360, 390, 768, 844x390, 1440 e 1920, pt e en: arquivo certo, pular, título parado, sem rolagem horizontal e sem erro no console. Em 1440: fim, rever, idioma com som e em tela cheia, `#impacto`, movimento reduzido, economia de dados, erro de arquivo e volta de história. |
| "Perguntas" | passou | Nenhuma sobreposição descendo a página em 360 e 390. Ver a falha 3. |
| Cartões | passou | Mesmo HTML, tamanho e conteúdo das categorias que a `origin/main` nas seis telas, pt e en. As outras seções têm a mesma altura. |
| Merge do dicionário `EN` | passou | As 309 entradas da `origin/main` continuam iguais, menos o texto trocado da seção. São 11 novas e nenhuma repetida. Na página em inglês, só mudam o texto da seção e o botão do vídeo. |

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média | 1. Estalo no som, aos 91,245 s, no canal direito, nos quatro arquivos. O sinal salta por cerca de quatro amostras até 1,06, acima do máximo (pico real de +1,8 dBFS), com a música em volta perto de 0,3. No Chromium o valor é o mesmo. A trilha original e a exportação anterior não têm o salto: ele nasceu na codificação em AAC. Há um desvio parecido, menor, perto de 83,6 e 89,2 s. Refazer só o áudio e conferir o pico no arquivo final; o vídeo não precisa ser recodificado. | frontend |
| baixa | 2. Em inglês, de 27,3 a 28 s, a legenda "in the sign-up flow," fica sozinha, terminada em vírgula, até a segunda linha entrar. | designer, opcional |
| baixa | 3. Em 360 e 390, rolando para cima e saindo do vídeo, pausa e tela cheia encostam até 20px em "Perguntas" enquanto somem. É a observação 2 da rodada anterior. | frontend, opcional |
| baixa | 4. Em 844x390, quem chega por `#impacto` ainda precisa rolar um pouco para o vídeo começar. Já registrado antes. | frontend, opcional |

### Problemas que já existiam

- A página da história da Flutter, já na `main`, ainda mostra "+37% na taxa de recuperação de senha" e a marca da casa de apostas na tela da biometria. O vídeo não usa nenhum dos dois. O PM decide se é intencional.

### Não testado e por quê

- Safari, iPhone e Firefox: não instalados.
- O estalo não foi ouvido por uma pessoa, só medido.
- Cenas depois de 36 s: amostragem de cerca de um quadro por segundo em pt e um a cada 1,8 s em en.
- Fluidez em aparelho real: não medida.

## Reteste da rodada 2 da spec: vídeo integrado ao fundo, 2026-12-29: aprovado

Testado em Chromium (Playwright), na cópia de trabalho sem commit, contra a `origin/main`. As duas falhas médias foram resolvidas. No CA12 vale a decisão do PM: desenho que chega à borda e se dissolve aos poucos é aceito; corte reto ou diferença de tom, não. Restam duas observações baixas.

| Item | Resultado | O que foi observado |
| --- | --- | --- |
| Falha 1a: abertura, 0 a 2 s | passou | Em 1440 e 390, tocando e quadro a quadro, sem retângulo. Dentro e fora da borda de cima, em 0 a 1,5 s, o tom difere no máximo 2 níveis de 255. |
| Falha 1b: emendas a 3, 33, 45, 66 e 81 s | passou | Em 390, 768, 1440 e 1920, as linhas e objetos se dissolvem, sem corte reto nem mudança de tom. Ver a observação 1. |
| Textos do vídeo com a fusão longa | passou | Filme inteiro, um quadro a cada 1,5 s, capturado da página em 1440 e 390, pt e en (288 quadros). Rótulos, números e legendas legíveis, inclusive Volkswagen, Avanade, Involves e os números finais. |
| Rótulo da Volkswagen, 56,2 a 69,1 s | passou | O efeito entra em 0,5 s, antes de o rótulo aparecer, e sai em 0,5 s, junto com a saída da cena. Sem salto visível. |
| Falha 2: "Perguntas" sobre os controles | passou | Em 360 e 390, pt e en, descendo de 6 em 6px: nenhuma sobreposição, com distância mínima de 10px. Ver a observação 2. |
| "Pular vídeo" visível com o vídeo tocando | passou | Em 360, 390, 768 e 1440, nas 364 posições de rolagem testadas com o vídeo tocando, o botão está inteiro na tela e livre. |
| Foco | passou | Com os outros controles ocultos, o foco em "Pular vídeo" os revela; o Tab segue por som, pausa e tela cheia, com foco visível. |
| Regressão | passou | Em 390 e 1440: pular, fim, rever, som, pausa, idioma no mesmo instante, tela cheia, movimento reduzido, economia de dados, volta de história e queda da conexão. Título parado ao pular e ao terminar. Sem rolagem horizontal e sem erro no console. |
| Painel depois dos cartões | passou | Igual ao da `main` até o fim dos cartões em 390, 768 e 1440, pt e en. Só muda a base, com "Rever vídeo". Experiência igual; Conteúdo e Contato com até 26 pixels isolados de suavização. |

### Observações

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | 1. Em 390, a 66 s, a base do celular azul se dissolve em cerca de 25px. É gradual, mas ainda é o ponto em que o fim do vídeo mais se nota. | designer, opcional |
| baixa | 2. Em 360 e 390, rolando para cima e saindo do vídeo, pausa e tela cheia encostam até 18px em "Perguntas" enquanto somem, por cerca de 0,25 s. Parado, não acontece. | frontend, opcional |

As falhas baixas 3 e 4 da rodada anterior (chegada por `#impacto` em 844x390 e em 1440x900) seguem abertas e opcionais.

### Não testado e por quê

- Safari, iPhone e Firefox: não instalados. A fusão usa `mask-composite` e `@property`; vale ver num iPhone antes de publicar.
- Fluidez em aparelho real e custo da máscara nova com CPU lenta: não medidos nesta rodada.
- Atuação e Liderança: sem comparação de pixels com a `main`; o diff não altera essas seções.
- CA10: não repetido, porque os arquivos de vídeo não mudaram.

## Rodada 2 da spec: vídeo integrado ao fundo, 2026-12-29: reprovado

Testado em Chromium (Playwright), na cópia de trabalho ainda sem commit, contra a `origin/main`. O comportamento está sólido e sem regressão. O parecer é reprovado só pelo CA12, que pede "em nenhuma cena": em parte das cenas ainda se percebe onde o vídeo acaba. O conteúdo dos mp4 não foi retestado, porque os arquivos não mudaram.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA12 | **falhou em parte** | Não há mais moldura, borda, canto nem barra. A cor do fundo segue a da cena, mas o limite do vídeo aparece em algumas cenas: ver a falha 1. |
| CA13 | passou | O fundo acompanhou o vídeo inteiro em 1440 e 390. As mudanças fortes coincidem com trocas de cena, sem piscar. A troca de idioma também não pisca. Ao abrir os cartões, o efeito some e o verde volta. |
| CA14 | passou | Pior contraste do texto da seção nas 36 cenas medidas por tela: 7,2:1. Rótulos, números e legendas do vídeo continuam legíveis dentro da fusão. |
| CA15 | passou, com simulação | Cerca de 10 pinturas por segundo com o vídeo tocando; nenhuma com ele pausado ou fora da tela. Em 390 com CPU 4 vezes mais lenta: 58,8 quadros por segundo com o efeito e 60,1 sem, nenhum quadro do vídeo perdido. |
| CA1 | passou | Nenhum pedido no topo; perto da seção, só o arquivo e o pôster certos, nas sete telas, pt e en. |
| CA2 | passou | Começa mudo pela regra nova, pausa fora da tela e com a aba oculta, retoma e respeita a pausa da pessoa. |
| CA3 | passou | Painel igual ao da `main` pixel a pixel até o fim dos cartões, em 1440, 768 e 390, pt e en. Só muda a base, com "Rever vídeo". A página não salta ao pular na chegada, no meio ou no fim. |
| CA4 | passou | Já visto, volta de história, movimento reduzido, economia de dados, 404, início bloqueado e 8 s sem tocar. "Ver o vídeo" toca com movimento reduzido, e a troca é imediata. |
| CA5 | passou | "Pular vídeo" é o primeiro foco; cartões ocultos fora da ordem; foco visível; ao pular, vai ao primeiro cartão. |
| CA6 | passou | Instante, som e pausa mantidos, inclusive em tela cheia e ao trocar durante a saída. |
| CA7 | passou, com ressalva | Sem rolagem horizontal nem controle cortado em 360, 390, 768, 1440, 1920, 844x390 e 1024x600; 44px no mínimo. Ver a falha 2. |
| CA8 | passou | Som, pausa e tela cheia certos. Em tela cheia o vídeo fica sem fusão. Sair dela e terminar nela deixam o estado coerente. |
| CA9 | passou | Experiência, Conteúdo e Contato iguais aos da `main`, salvo até 26 pixels isolados de suavização. Categorias abrem. Sem erro no console. |
| CA11 | passou | Eventos corretos e sem repetição em toques seguidos. |

Também passaram: três toques seguidos em "Pular vídeo" (nenhuma categoria abre), rever e pular três vezes, girar e redimensionar com o vídeo tocando, canvas do fundo indisponível ou falhando no meio (fica o escuro fixo e o vídeo segue), rede de 400 kbps e conexão interrompida no meio (abre os cartões). Os controles somem ao sair da seção.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média, reprova por ser critério de aceite | 1. O limite do vídeo ainda se percebe. **a)** Abertura, 0 a 2 s, em 1440x900 por `#impacto`: aparece um retângulo mais escuro, porque o fundo é um pouco mais claro que o vídeo (15, 20, 19 contra 11, 18, 16, na borda de cima). É a primeira imagem de quem chega. **b)** Cenas com linhas ou objetos até a borda: em 390x844, corte reto em cima e embaixo a 3, 33, 45 e 66 s; em 1920x1080, também nos lados a 33, 45, 66 e 81 s. A cor continua, mas o desenho para numa linha reta. | designer e frontend |
| média | 2. No celular, "Perguntas" cobre os botões de pausa e tela cheia enquanto o vídeo entra na tela. Em 390x844, role até o topo da seção ficar entre 364 e 444px abaixo do topo da janela; em 360x740, entre 240 e 320px. "Pular vídeo" fica livre, e o vídeo ainda não toca nesse trecho. Causa: os controles não sobem acima do início do vídeo. Com o vídeo mais visível, não há sobreposição (mínimo de 6px). Em 768, 844 e no computador não acontece. | frontend |
| baixa | 3. Em 844x390, quem chega por `#impacto` vê os controles e só uma faixa do vídeo, que não começa até a pessoa rolar um pouco. Segue a regra da spec. | frontend, opcional |
| baixa | 4. Em 1440x900, quem chega por `#impacto` e não rola vê os controles sobre a segunda linha da frase de abertura ("gets complex.", a 3 s). Rolar até o vídeo caber inteiro resolve. Decorre do desvio aceito. | designer, opcional |

Para a falha 1b, o PM pode aceitar o limite como desvio na spec, já que o vídeo não tem imagem além da borda. A 1a deve ser corrigida.

### Problemas que já existiam

- Sem canvas em toda a página (caso raro), o script do topo do site falha e a seção perde os cartões, também na `main`.

### Não testado e por quê

- Safari, iPhone e Firefox: não instalados. A fusão usa `mask-composite`; vale ver num iPhone antes de publicar.
- Fluidez em aparelho real: só simulação de CPU lenta.
- Girar já em tela cheia: o navegador de teste não permite.
- Atuação e Liderança: sem comparação de pixels com a `main`; o diff não altera essas seções.
- CA10: não repetido, porque os arquivos não mudaram.

## Reteste (rodada 2), 2026-12-29: aprovado

Testado em Chromium (Playwright) na cópia de trabalho sobre `7fbf56a`, ainda sem commit. As seis ressalvas da rodada 1 foram resolvidas, sem falha nova. Fica uma observação baixa, que não impede publicar.

| Ressalva da rodada 1 | Resultado | O que foi observado |
| --- | --- | --- |
| 1. "Pular vídeo" em 844x390 | passou | Com o menu recolhido, o botão fica no canto, 12px abaixo da borda do vídeo. A legenda do 55 é lida inteira a 67,5 e 69 s, e o rosto na cena da Wine aparece a 39, 41 e 42 s, em pt e en. O botão ainda toca o canto da moldura do 55 e o alto do cartão da foto, sem esconder texto do vídeo. Com o menu visível e o vídeo abaixo dele, também não cobre a legenda. |
| 2. Dois toques em "Pular vídeo" | passou | De 80 a 1000 ms, em nove intervalos, com toque em 390x844 e mouse em 1440x900: nenhuma categoria abriu. Depois da espera, o cartão abre com um toque. Durante a espera, Tab e Enter funcionam. |
| 3. "Um só produto." / "One product." | passou | Completa de cerca de 28,6 a 30,7 s, 2,1 s (a spec pede 1,8 s). "+30%" fica legível a partir de 31,6 s e a legenda, de 31,8 s em pt e 32 s em en; ambos seguem na tela até pelo menos 34,4 s. |
| 4. Passagem pela seção | passou | Pelo menu até Contato, e subindo de Contato ao início, em 390 e 1440: nenhum pedido de vídeo e nenhum `video_inicio`. Quem para na seção vê o vídeo começar 0,2 a 0,3 s após a rolagem do menu e 0,4 a 0,5 s após a roda. `#impacto` toca em 390, 768 e 1440. Rolagem lenta não pausa; sair pausa e voltar retoma. |
| 5. Rótulo da Volkswagen | passou | Livre da foto e da borda do painel nos seis instantes vistos de 60 a 62 s, em pt e en. |
| 6. Temperatura | passou | "21,5°" em pt e "21.5°" em en. |

**Arquivos:** 108 s e 3240 quadros nos quatro. 540p com 10,4 e 10,3 MB, 720p com 19,7 e 19,6 MB. Som estéreo de 108 s, -16,2 LUFS, pico de -4,3 dB, sem trecho mudo. Sem quadro preto nem congelado. Nas emendas, a diferença entre quadros vizinhos é igual à da exportação anterior, sem salto.

**Regressão em 390 e 1440:** fim do vídeo, pular, rever, som, pausa e troca de idioma no mesmo instante passaram. O título não se move ao pular nem ao terminar. Sem rolagem horizontal e sem erro no console.

### Observação

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | Abrir `#conteudo` ainda pede o pôster e o início do vídeo, porque essa seção é vizinha e entra na margem de carregamento antecipado. O vídeo não toca e nenhum evento é registrado. | frontend, opcional |

Os vídeos foram trocados com o mesmo nome. Não há problema agora, porque a `main` ainda não tem esses arquivos. Depois de publicados, o cache de um ano exige nome novo a cada mudança.

### Não testado e por quê

- Safari, iPhone e Firefox: não instalados. Vale um teste em aparelho.
- Toque real em aparelho: foi simulado pelo navegador.
- Som ouvido por uma pessoa: só medição.
- Tela cheia, movimento reduzido, economia de dados e volta de uma história: não repetidos nesta rodada; valem os resultados da rodada 1.

## Rodada 1, 2026-12-29: aprovado com ressalvas

Testado em Chromium (Playwright), com servidor local que aceita `Range` e resolve URLs sem `.html`, na versão `7fbf56a` contra a `origin/main`. Nenhum critério desta spec falhou e não há problema bloqueante nem alto. Restam três ressalvas médias e três baixas.

### A. A seção

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | No topo, nenhum pedido de vídeo ou pôster. Perto da seção, só o arquivo certo: 540 em 360 e 390, 720 em 768, 844, 1440 e 1920, no idioma ativo. |
| CA2 | passou | Começa mudo, pausa fora da tela, continua ao voltar e respeita a pausa da pessoa. |
| CA3 | passou | HTML, posição e tamanho dos cartões idênticos aos da `main` em 1440, 768 e 390, pt e en. Título parado ao pular e ao terminar; o fim foi conferido com os 108 s tocados até o final. |
| CA4 | passou | Já visto, volta de história (link, botão voltar e aba nova), movimento reduzido, economia de dados, 404, início bloqueado e 8 s sem tocar (8,4 s medidos) levam aos cartões. "Ver o vídeo" toca nos casos em que há arquivo. Sem JavaScript, o vídeo e o botão ficam ocultos. |
| CA5 | passou | Ordem: pular, som, pausar, tela cheia. Os cartões ocultos não recebem foco. Foco visível, Enter e Espaço funcionam, rótulos mudam com o estado, foco vai ao primeiro cartão ao pular. |
| CA6 | passou | Instante, som e pausa mantidos na troca, inclusive em trocas seguidas, em tela cheia e durante a saída do vídeo. Textos com par em `EN`. |
| CA7 | passou | Sem rolagem horizontal nem controle cortado nas seis telas, pt e en. Controles com 44px no mínimo. Ver a ressalva 1. |
| CA8 | passou | Som, pausa e tela cheia corretos. Sair pelo botão ou pelo navegador, pular e terminar em tela cheia deixam o estado coerente. |
| CA9 | passou | Conteúdo das três categorias, âncoras e menu iguais aos da `main`, sem erro novo no console. A seção cresce 72px por causa do botão "Rever vídeo", como previsto. |
| CA10 | passou | 720p: 19,8 e 19,6 MB. 540p: 10,4 e 10,3 MB. Índice no início do arquivo, H.264 e AAC estéreo, 108 s. Texto em inglês sem corte. |
| CA11 | passou | `video_inicio`, `video_pulou`, `video_fim`, `video_som`, `video_rever` e a etiqueta `video_pulou_em` disparam, sem repetição em clique duplo. |

Também foi testado: chegar por `#impacto`, vir de baixo sem salto da página, `sessionStorage` bloqueado, pôster ausente, girar a tela com o vídeo ativo e rede de 400 kbps (o vídeo começa em 4,5 s e avança com pausas, sem erro).

### B. O vídeo final

| Verificação | Resultado | O que foi observado |
| --- | --- | --- |
| Textos | passou | pt e en iguais à tabela da spec do vídeo, sem erro de ortografia, corte ou sobreposição entre frases. |
| Tempo de leitura | com ressalva | Resultados ficam 2 s ou mais. Uma frase fica menos que o previsto: ver a ressalva 3. Os quatro pareceres da Coops ficam completos por cerca de 1,1 s. |
| Marca da casa de apostas | passou | Coberta entre 13 e 25 s (5 quadros por segundo na passagem dos celulares), nas miniaturas de 95 a 101 s e nos fragmentos do início. |
| Dados pessoais e marcas | passou | Nomes fictícios, CPF mascarado e código de pagamento de exemplo. Capa, música e artista não aparecem na central. Os outros nomes de clientes já estão no site. |
| Quadros | passou | Nenhum quadro preto nem trecho congelado nos quatro arquivos. |
| Som | passou | Presente do começo ao fim, -16,2 LUFS, pico de -4,3 dB, sem estouro nem trecho mudo. |
| Números contra o site | passou | −83%, +46%, +37%, +30%, 10 milhões, cinco frentes, R$ 1 milhão, 100+, 15% estimado, 91, 55, 5 anos, 12 designers com PDI, ~0%, 4,18, 3 áreas, 40+, 10+ e 50+ conferem com `index.html` e `cases/`. |

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média | 1. "Pular vídeo" cobre conteúdo em telas baixas. Em 844x390, com o vídeo inteiro na tela, o botão desce por causa do `top` fixo de 84px e tampa a legenda do número 55 (66,5 a 69 s) e parte da foto na cena da Wine (37 a 42 s). Em 1024x600 ele desce, mas a legenda ainda se lê. Em tela cheia não acontece. | frontend |
| média | 2. Dois toques em "Pular vídeo" abrem uma categoria. Em 390x844, toque duas vezes no mesmo ponto com 250 a 700 ms de intervalo: o segundo toque cai no cartão que ainda está entrando. Com 150 ms, e com clique duplo do mouse em 1440, não acontece. Sugestão: ignorar cliques nos cartões até a entrada terminar. | frontend |
| média | 3. "Um só produto." / "One product." fica completa só de 29,4 a 30,3 s, cerca de 0,9 s. A spec do vídeo pede 1,8 s (CA3 daquela spec). As duas primeiras linhas ficam mais tempo na tela. Corrigir exige nova exportação dos quatro arquivos. | designer |
| baixa | 4. Quem passa pela seção pelo menu ou por âncora baixa o pôster (25 KB) e abre um pedido de vídeo. Uma vez, em 390 com `#conteudo`, o vídeo chegou a tocar na passagem e registrou `video_inicio`, o que pode inflar um pouco essa contagem. Não se repetiu. | frontend |
| baixa | 5. Entre 60 e 62 s, o rótulo "VOLKSWAGEN · MOBILIDADE" encosta no círculo da foto e na borda do painel. Continua legível. | designer |
| baixa | 6. Na versão em português, a temperatura aparece como "21.5°" (66 s), com ponto em vez de vírgula. | designer |

### Problemas que já existiam

Nenhum encontrado nas partes testadas.

### Não testado e por quê

- Safari e iPhone: não há WebKit instalado. A tela cheia do iPhone tem código próprio e precisa de um teste em aparelho.
- Firefox: não instalado.
- Travar na horizontal em tela cheia e girar já em tela cheia: o navegador de teste não simula. A tela cheia foi vista em 390x844 e 844x390 separadamente.
- Cache de voltar real do navegador: só simulado por evento.
- Chegada dos eventos ao painel do Clarity: a rede de teste bloqueia o serviço. Foi conferida a chamada.
- Som ouvido por uma pessoa: a análise foi por medição.

## Nota do PM sobre a rodada 3

2026-12-29: o estalo de 91,2 s foi corrigido só no áudio, com a imagem copiada sem recodificar (conferido por md5). O pico voltou ao da trilha original nos quatro arquivos. Medido, não ouvido por uma pessoa.
