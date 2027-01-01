# Medição do vídeo da página inicial

**Pedido do Gabriel:** "Quero implementar também uma forma de medir o quanto o vídeo está sendo assistido e quanto do vídeo está sendo assistido."

## Problema e objetivo

O Clarity já recebe `video_inicio`, `video_pulou`, `video_fim`, `video_som` e `video_rever`. Como o vídeo começa sozinho, `video_inicio` não prova que alguém assistiu, e quem vai embora sem pular some da conta. Passa a ser possível saber quantas pessoas viram o vídeo na tela, quantas assistiram de fato e até que parte.

## Escopo

- Inclui: cinco eventos novos no Clarity.
- Não inclui: mudança no vídeo, nos controles, no comportamento da seção ou nos cinco eventos atuais.

## Comportamento

Nada muda para quem visita. `assets/js/medicao-v3.js` substitui `medicao-v2.js` nas 16 páginas (cache de um ano) e acompanha `#hvv`, `#hvq` e `#hvagain`, sem tocar no código do vídeo em `index.html` (só na linha do script).

| Evento | Quando dispara |
| --- | --- |
| `video_visto` | metade ou mais do quadro do vídeo (`#hvq`) na tela por 1 segundo seguido, com a aba à vista |
| `video_10s` | 10 segundos assistidos |
| `video_25`, `video_50`, `video_75` | 25%, 50% e 75% da duração assistidos |

- Tempo assistido é o tempo que tocou de verdade: soma os avanços do vídeo entre um `timeupdate` e outro. Pausa não conta, e salto de posição (volta ao ponto ao trocar o idioma, barra nativa do iPhone) também não.
- Trocar o idioma no meio mantém o tempo já assistido. "Rever vídeo" zera a soma, para duas vezes curtas não virarem uma longa.
- Cada evento dispara no máximo uma vez por carregamento da página.
- Quem volta de uma história e cai direto nos cartões não gera nenhum evento do vídeo.

## Critérios de aceite

- [x] CA1: assistindo do início ao fim, os cinco eventos novos disparam uma vez cada, na ordem, junto com `video_inicio` e `video_fim`.
- [x] CA2: pular, sair da seção ou pausar no meio dispara só as marcas já atingidas.
- [x] CA3: salto de posição não conta como tempo assistido; troca de idioma no meio preserva a soma.
- [x] CA4: "Rever vídeo" zera a soma e não repete evento já enviado no mesmo carregamento.
- [x] CA5: sem o vídeo (volta de história, movimento reduzido ou qualquer caso em que ele não aparece) nenhum evento novo dispara e não há erro.
- [x] CA6: os eventos anteriores, do vídeo e do resto do site, seguem iguais e sem duplicar.
- [x] CA7: nenhuma mudança visual nem no comportamento do vídeo.

## Quem participa

Front-end (implementação) e QA (`qa.md`). Designer e back-end não participam.

## Como saber se funcionou

No Clarity, comparar sessões em sequência: `video_visto`, `video_10s`, `video_25`, `video_50`, `video_75`, `video_fim`. A queda entre uma e outra mostra onde as pessoas param. Como o vídeo recomeça a cada atualização da página, olhar sessões, não o total de eventos.

## Decisões e suposições

- Marcas por porcentagem, e não por cena: continuam valendo se o vídeo mudar.
- 10 segundos é o corte para "assistiu de fato", escolha nossa.
