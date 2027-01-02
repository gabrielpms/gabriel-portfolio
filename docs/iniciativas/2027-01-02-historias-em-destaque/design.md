# Design: três histórias em destaque

A referência é o site (`index.html`, blocos "Está com pouco tempo?"). `prototipo/faixa.html` é a versão anterior, no fluxo da seção.

## Decisões

- **Pergunta:** pílula de 44px no canto inferior direito, com "Sim" e ×. Flutua porque, depois de 1 minuto, a pessoa pode estar em outra seção.
- **Aberta:** no mesmo lugar, caixa com uma linha por história: número, nome, legenda curta e seta. Três linhas de 54px, 206px de altura, também no computador.
- **Dispensar:** ×, ou Esc com o foco nela. Vale para a visita inteira.
- **Foco:** não se move quando a pergunta surge; um `role="status"` a anuncia. "Sim" leva o foco ao ×; fechar o devolve a quem o tinha antes.

## Posição

| Largura | Posição | Largura da caixa |
| --- | --- | --- |
| Acima de 900px | 16px da direita e de baixo | 380px |
| Até 900px | 16px da direita, 72px de baixo, acima de "Perguntas" | 380px ou a tela menos 32px |

Fica abaixo do menu e dos painéis na ordem das camadas.

## Estados

- Fundo sólido em `--ink`, com borda e sombra, para manter o contraste sobre seções claras e escuras.
- Entrada só por opacidade, em 0,6s. Movimento reduzido: sem animação.
- Hover: menta a 7% nas linhas. Foco: contorno de 2px em `--mint`.

## Tempo

`ESPERA`, em segundos, no bloco "Está com pouco tempo?" do script de `index.html`.
