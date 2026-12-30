# QA

## Rodada 1, 2026-12-30: aprovado

Commit `21abb0f` comparado com `origin/main`, no Chromium, em 1440px e 390px. Uma ressalva média.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Seções e menu na ordem da spec, em PT e EN. Em 1440px, cada link para o topo da sua seção. Em 390px o menu só mostra Início e Contato, como na `main`. |
| CA2 | passou | Rolando a página toda, o item ativo passa por Início, Atuação, Histórias, Experiência, Liderança e Contato, nas duas larguras e idiomas. |
| CA3 | passou | 02 · Impacto / Impact, 03 · Experiência / Experience, 04 · Perfil de liderança / Leadership profile. Em inglês, o texto das três seções só difere da `main` nesses rótulos, sem português. |
| CA4 | passou, com ressalva | Claro, verde, escuro, verde, claro, verde: nenhum vizinho repete. Experiência ganhou contraste; Perfil de liderança perdeu (ver Falhas). |
| CA5 | passou | Com os cartões abertos, atualizar em Experiência, Perfil de liderança, Conteúdo e Contato mantém a posição (diferença máxima de 1px). Com o vídeo já para trás, o fim dele não move a leitura. Há uma exceção que já existia (ver abaixo). |
| CA6 | passou | Sem rolagem horizontal nem erro novo no console. "Pular vídeo" mantém o título parado e leva o foco ao primeiro cartão; "Ver o vídeo" volta a tocar. Painéis de categoria e de depoimentos abrem, fecham com Esc e devolvem o foco. A chegada a `/#impacto` vinda de uma história e o voltar do navegador caem na seção, com os cartões. |

Contraste medido no fundo real, no pior ponto de cada texto (AA pede 4,5 para texto pequeno):

| Texto | `main` | Nova, 1440px | Nova, 390px |
| --- | --- | --- | --- |
| Perfil de liderança: texto dos cartões, 14,5px | 7,8 | **4,22** | **4,46** |
| Perfil de liderança: rótulo da seção | 4,45 | 3,41 | 3,49 |
| Perfil de liderança: número do cartão | 9,17 | 4,68 | 4,88 |
| Perfil de liderança: introdução | 8,3 | 5,37 | 5,38 |
| Experiência: descrição dos cargos | 4,53 (4,29 em 390px) | 8,3 | 8,3 |
| Experiência: legenda dos números | 4,33 (4,05 em 390px) | 8,3 | 8,3 |

O site já aceita valores parecidos em painel verde: 4,05 a 4,53 na Experiência da `main`, 3,72 em "histórias" nos cartões, 3,33 a 3,66 nos rótulos de seção.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| média | Texto dos cartões de Perfil de liderança um pouco abaixo de AA sobre o verde: 4,22 em 1440px, pior no cartão L.06, e 4,46 em 390px. O rótulo da seção também caiu, de 4,45 para 3,41, igual aos outros painéis verdes. Continua legível nas capturas. Se for publicar, clarear o texto ou escurecer o fundo dos cartões só nesse painel. | frontend |

### Problemas que já existiam

- **Média:** depois de clicar em "Ver o vídeo", se a pessoa rola para a seção de baixo e o vídeo termina, a página volta para os cartões (em 1440px, a seção de baixo vai de 100px para 772px do topo; em 390px, para cerca de 1684px). O foco continua no botão do vídeo e o código o leva ao primeiro cartão. Medido igual na `main`. Como o vídeo pausa ao sair da tela, só acontece se ele terminar logo na saída. Agora a seção afetada é Experiência, não Conteúdo. Responsável: frontend.
- **Baixa:** rótulos de seção e e-mail de contato abaixo de AA nos painéis verdes (2,91 a 3,75).

### Não testado e por quê

- Safari, iPhone e Android reais: só havia Chromium.
- Fim do vídeo com a seção já para trás: o evento foi simulado, porque o vídeo pausa ao sair da tela.
- Clarity e medição da Vercel: bloqueados ou ausentes no ambiente local.
- 768px: fora do escopo pedido para este teste.
