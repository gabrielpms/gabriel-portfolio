# QA

## Rodada 1, 2027-01-01: aprovado

Testado no Chromium com os arquivos .mp4 reais do site (126,5 s) e scripts próprios, em comparação com a `main`. Clarity simulado e hosts externos bloqueados. Nos casos acelerados (2x a 8x), a marca pode passar 1 a 4 s do ponto exato, porque o vídeo avança mais entre um `timeupdate` e outro.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Dois ciclos completos em velocidade normal. 1440px EN: `video_10s` aos 10,04 s, `video_25` aos 31,82, `video_50` aos 63,43, `video_75` aos 95,07 e `video_fim` aos 126,5. 390px PT: 10,25, 31,78, 63,37, 94,98 e 126,5. Sete eventos em cada ciclo, na ordem, uma vez cada. Mesmo resultado em tela cheia, saindo dela no meio ou ficando até o fim. |
| CA2 | passou | Pular aos 9 s registra só `video_visto`; aos 12 s, também `video_10s`. Ao rolar para fora, o vídeo pausa, nada dispara em 3 s, e a soma continua na volta. Pausar e retomar pelo teclado dá o mesmo resultado. |
| CA3 | passou | 25 saltos entre 3 s e 100 s e um arrasto de 3 s a 110 s não geram marca de tempo. Três trocas de idioma seguidas preservam a soma: `video_10s` aos 10,55 s e `video_25` aos 32,34 s. |
| CA4 | passou | Depois de pular aos 28 s, "Rever vídeo" só gera `video_25` após 31,6 s novos e não repete `video_10s`. Depois do fim, a segunda vez gera só `video_rever`, `video_inicio` e `video_fim`. |
| CA5 | passou | Volta de uma história (botão voltar e link "Portfólio"), movimento reduzido e vídeo que não carrega (404): nenhum evento novo e nenhum erro de script. |
| CA6 | passou | Pular, som e rever geram os mesmos eventos da `main`, mais os novos. Sete eventos de clique da inicial e os de imagem, LinkedIn, e-mail e próxima história nas 15 histórias são iguais aos da `main`, sem duplicar; a única diferença é o destino da Avanade, previsto em outra iniciativa. |
| CA7 | passou | Seção do vídeo no mesmo quadro, em 1440, 768 e 390px, PT e EN: imagem (SSIM 1,0) e posição de todos os elementos idênticas às da `main`. O fundo animado foi ocultado na comparação por variar a cada quadro. |

Outras verificações:

- **Conexão lenta:** com 5 interrupções até os 10 s, e em outro teste com uma parada no meio, a espera não conta como tempo assistido.
- **Vídeo que trava de vez:** os cartões entram depois de 8 s, como já acontecia, e só ficam as marcas atingidas.
- **Clique duplo e cliques repetidos em "Pular vídeo":** um só `video_pulou`, sem abrir cartão por engano.
- **Passagem rápida pela seção (4 vezes, 0,6 s cada):** nenhum `video_visto`.
- **Clarity ausente:** o vídeo funciona e não há erro.
- **Arquivo antigo:** nenhuma das 16 páginas cita `medicao-v2`, e todas carregam `medicao-v3.js`, que existe.

### Falhas

Nenhuma.

### Problemas que já existiam

- Baixa, front-end: se a função do Clarity existir e lançar erro, o vídeo não dá lugar aos cartões no fim, porque `ctrack` e `ctag` em `index.html` não tratam erro. `medicao-v3.js` trata, e seus cinco eventos saem normalmente nesse caso. Situação improvável.

### Não testado e por quê

- Chegada dos eventos ao painel do Clarity: rede externa bloqueada. Conferir depois da publicação.
- Safari e iPhone, inclusive a tela cheia nativa: não disponíveis. O salto de posição foi simulado por script.
- Firefox: não testado.
- Aba oculta de verdade: o Chromium sem janela não a reproduz. A regra foi conferida na leitura do código.
