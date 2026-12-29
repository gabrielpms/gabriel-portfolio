# QA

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
