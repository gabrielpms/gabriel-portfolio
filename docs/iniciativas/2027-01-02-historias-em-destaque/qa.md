# QA

## Rodada 3, 2027-01-02: aprovado

Reteste só do clique duplo em "Sim" e de um clique depois da trava (commit `9f7c1e4`). O resto vale das rodadas 1 e 2.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA2 | passou | Depois da trava, a linha do GetNinjas abre a história, por mouse em 1440 e por toque em 390 |
| CA5 | passou | Dois toques em "Sim" em 390, com a categoria 03 atrás, e dois cliques em 1440, com intervalos de 0, 80, 200 e 400 ms: a lista fica aberta, a caixa absorve o segundo, e nenhuma história ou categoria abre |
| CA6 | passou | O clique duplo registra só `pouco_tempo_sim` |

### Falhas

Nenhuma. As das rodadas 1 e 2 estão corrigidas.

### Não testado e por quê

O mesmo da rodada 1.

## Rodada 2, 2027-01-02: aprovado com ressalva

Reteste só das duas correções e dos acionamentos da pílula e da lista, em 1440 e 390, em português (commit `a210372`). O resto vale da rodada 1.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA2 | passou | As três linhas abrem a história certa por mouse em 1440 e por toque em 390. Pelo teclado, retestada a primeira linha |
| CA5 | passou | O clique e o toque 25px à esquerda da pílula agora abrem a categoria que está atrás |
| CA6 | passou | Um evento por linha aberta |

"Sim", os dois ×, Enter, Espaço e Esc funcionam. O × da lista responde mesmo durante a trava de 500 ms, com uso normal.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média | O clique duplo em "Sim" não abre mais GetNinjas, mas o segundo toque atravessa a lista travada e aciona o que está atrás. Em 390x844, com a categoria 03 atrás da pílula, dois toques seguidos em "Sim" abrem o painel dela e registram `categoria_3`. Reproduzido com intervalos de 0, 80, 200 e 400 ms. Em 1440, o segundo clique também chega à página, mas ali não havia botão nem link atrás. Causa: `.dstc.segura` tira os cliques da caixa inteira; tirá-los só dos links (`.dstc.segura a`) faria a caixa absorver o toque | frontend |

### Não testado e por quê

Nada novo além do que consta na rodada 1.

## Rodada 1, 2027-01-02: reprovado

Chromium, com relógio simulado, serviços externos bloqueados e Clarity simulado. O vídeo foi uma versão curta em WebM (12 s), porque o navegador de teste não toca MP4.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Com o vídeo pausado na tela por 90 s, ou em tela cheia por 70 s, nada surge. Surge cerca de 60 s depois do fim ou do pulo e, sem vídeo, 60 s depois de as categorias aparecerem (60,3 s em tempo real). Aba oculta não conta. "Ver o vídeo" zera a contagem e esconde a pílula e a lista. Com painel aberto, espera e surge até 2 s depois de ele fechar. Não volta depois de ×, Esc, "Sim", história aberta em outra aba, recarga ou volta pelo navegador, inclusive bfcache. Recarregar sem ter respondido recomeça o minuto |
| CA2 | passou | As três linhas abrem a história certa por mouse, toque e teclado, em português e inglês, com o idioma mantido |
| CA3 | passou | 4,85/5 (4.85/5), +30% e 15% iguais aos das histórias, nos dois idiomas |
| CA4 | passou | 1440, 768, 390, 360 e 844x390, em PT e EN: sem corte nem rolagem lateral, acima de "Perguntas" e sem cobrir o menu. Menor contraste: 8,9:1 |
| CA5 | falhou | Rolagem, foco, vídeo, painéis e eventos seguem como antes, mas uma área invisível ao lado da pílula bloqueia cliques na página, inclusive nas categorias |
| CA6 | passou | `pouco_tempo_visto`, `pouco_tempo_sim` e `destaque_flutter`, `destaque_santander` e `destaque_getninjas`, uma vez cada, sem `cartao_` duplicado |

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| alta | A caixa `.dst` tem até 380px de largura mesmo fechada. À esquerda da pílula sobra uma faixa invisível de 44px de altura que recebe o clique (em português, 101px de largura em 1440 e 844, 79px em 390; em inglês é maior, porque a pílula é mais curta). Em 1440x900, com a pílula à vista, role até a categoria 03 ficar na altura dela e clique no cartão cerca de 40px à esquerda da pílula: nada acontece. 60px mais à esquerda, o painel abre. Conforme a rolagem, a faixa também passa sobre "Falar no LinkedIn", "Copiar e-mail", "Ver o vídeo", depoimentos e abas de conteúdo | frontend |
| média | Clique duplo em "Sim" abre GetNinjas sem querer: a terceira linha surge onde estava o botão, e a visita registra `destaque_getninjas`. Reproduzido nas 2 tentativas, em 1440. O vídeo já tem proteção para o mesmo caso em "Pular vídeo" | frontend |

### Verificado sem falha

- Pergunta ou lista à vista e painel aberto depois (categoria, depoimentos, perguntas e "Onde o valor está"), em 1440 e 390: ficam por baixo do painel.
- Troca de idioma com a pílula e com a lista à vista: textos, nomes acessíveis e anúncio acompanham.
- Fim da página: os botões de contato ficam livres. A lista cobre parte da citação e do rodapé, mas o × está sempre ao alcance.
- Teclado: "Sim" leva o foco ao ×, fechar o devolve, e o foco é visível. Com movimento reduzido, a pergunta funciona normalmente.
- Regressão: eventos da inicial e de Santander e Flutter iguais aos da `main`. As 16 páginas carregam `medicao-v4.js`; `medicao-v3` só aparece na documentação antiga.
- Nenhum erro no console.

### Problemas que já existiam

Nenhum encontrado no escopo.

### Não testado e por quê

- Safari, iPhone real (inclusive tela cheia própria) e leitor de tela: indisponíveis aqui.
- Vídeo MP4 original até o fim: o navegador de teste não tem o codec.
- História aberta pelo menu do botão direito ou por toque longo ("abrir em nova aba"): não foi exercitada. Pelo código, a página não recebe clique nesse caso, e a pergunta pode surgir.
