# Design: três histórias em destaque

Protótipo: `prototipo/faixa.html` (CSS, HTML e entradas do `EN`). Injetado numa cópia do site para as capturas; o site não mudou.

## Decisões

- **Uma caixa só, dividida por linhas**, em vez de três cartões soltos. Não tem capa, ícone nem imagem: as categorias continuam sendo o elemento forte da seção.
- **O número puxa a leitura.** Ângulo em `--mint2`, nome em Inter 700, número em Inter 800 `--mint`, legenda em `--on2`.
- **Título dentro da caixa.** Fora dela, sobre as cenas claras do vídeo, o contraste caía para 2,5:1.
- **Lugar:** dentro de `#impacto > .in`, entre `#hv` e `#hvcards`, para aparecer durante o vídeo e antes das categorias depois dele (ajuste do PM: abaixo das categorias ela ficava a 1.850px do topo no celular).
- **Reaproveitado:** tokens, `.cena`, linhas finas, serifada dos títulos de cartão, seta. **Novo:** `.dst`, porque `.catcard` e `.cs-card` são cartões altos e soltos. Se aprovado, entra no design system como "Faixa de destaque".

- **Pergunta antes das histórias** (pedido do Gabriel, 2027-01-02): fechada, a faixa tem só a pergunta, uma linha de apoio e o botão "Sim" (78px em 390). "Sim" abre os cartões no mesmo lugar; "Fechar", em contorno, volta à pergunta. Não há botão "Não": quem não tem pressa segue a página.

## Responsividade

| Largura | Comportamento |
| --- | --- |
| Acima de 900px | Três colunas, com "Ler a história →" visível |
| Até 900px | Três linhas: número, texto e seta. "Ler a história" fica só para leitor de tela, para encurtar a faixa |
| Até 560px | Título em 21px; margem lateral de 18px durante o vídeo |

Altura da faixa aberta: 449px em 390, 468px em 360, 355px em 768 e 275px em 1440. Cada linha inteira é o link (mínimo de 92px de altura).

## Estados

- **Repouso:** fundo `rgba(9,13,11,.34)`. **Com vídeo (`.cena`):** `rgba(9,13,11,.72)`.
- **Hover:** fundo menta a 7% e seta 4px à direita.
- **Foco:** contorno de 2px em `--mint`, para dentro (`outline-offset:-4px`), porque a caixa corta o que sai dela.
- **Movimento reduzido:** sem transição nem deslocamento.
- Não há estado vazio, de erro ou de carregamento: o conteúdo é fixo no HTML.

## Contraste (menor valor)

Sem vídeo, com hover, no ponto mais claro do painel: legenda 5,0:1, ângulo 5,3:1, título 6,3:1, número 7,1:1. Com vídeo, amostrado a cada 2,5s: legenda 6,8:1, ângulo 7,6:1, título 11:1.

## Inglês

| Português | Inglês |
| --- | --- |
| Está com pouco tempo? | Short on time? |
| Mostro 3 histórias para começar. | I'll show you 3 stories to start with. |
| Comece por estas três. | Start with these three. |
| Sim / Fechar | Yes / Close |
| Liderança em escala | Leadership at scale |
| Liderança de pessoas | People leadership |
| Estruturação de time | Building a team |
| de transações dos clientes que usam o app. 13 designers em 4 frentes. | more transactions from customers who use the app. 13 designers across 4 fronts. |
| 4,85/5 | 4.85/5 |
| de satisfação do time, com 100% de adesão ao PDI. | team satisfaction, with 100% adoption of development plans. |
| designers com processo e PDI em 5 meses, com 2 promoções e quase nenhuma saída. | designers with processes and development plans in 5 months, with 2 promotions and almost no turnover. |
| Ler a história | Read the story |

## Para o front-end

- **Medição:** a regra `a[href^="/cases/"]` de `medicao-v3.js` já pega estes links e os conta como `cartao_<história>`, misturados aos do painel. Na v4, a regra de `.dstl a` (sugestão: `destaque_<história>`) precisa vir antes dela.
- **Troca do vídeo pelas categorias:** as categorias entram acima da faixa. No celular, quem estiver lendo a faixa com parte do vídeo ainda à vista a perde quando ele termina: ela desce cerca de 1.270px (medido em 390px). Com o vídeo quase fora da tela isso não acontece, porque `abre()` já mantém a leitura parada. Ajustar em `abre()`.
