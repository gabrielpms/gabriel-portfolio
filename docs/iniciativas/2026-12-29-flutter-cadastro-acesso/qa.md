# QA

## Verificação em produção, 2026-12-29: publicado

Um único acesso a `https://gabriel-portfolio-indol.vercel.app/cases/flutter-cadastro-acesso`: resposta 200 e HTML idêntico, byte a byte, ao da `origin/main` (a010681, PR 57). Os números novos (17%, 24%, 13%, 2min45s para 1min35s, 83% e +37%) estão no ar.

Não testado em produção: a página no navegador, as imagens e as outras páginas, para evitar o bloqueio 403 da proteção da Vercel. A biometria com tela e a nota 4,85 são de outra iniciativa e ainda não foram publicadas.

## Rodada 1, 2026-12-29: aprovado com ressalvas

Commit d16bcd8 comparado com `origin/main`. Testado no Chromium em 1440, 768, 390 e 360px, em português e inglês.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Todos os textos da tabela conferem com a página nos dois idiomas, inclusive "1min35s" e "1m35s". A ordem do capítulo 06 é a da spec. O `kl` do cartão está gravado nos dois idiomas e não é exibido. |
| CA2 | passou | Nenhum +46%, −1min20s ou +37% em cadastros. O único +37% é o da recuperação de senha. "Chamados de atendimento" só aparece com o complemento sobre senha. |
| CA3 | passou | M.01 a M.05 em sequência e visíveis. Os oito acessos à ampliação abrem a tela certa, com clique em 1440px e toque simulado em 768 e 390px, com o mesmo tamanho da `main`. Enter abre, setas trocam, Tab fica preso, Esc e o botão fecham. Com Esc, o foco volta à origem. |
| CA4 | passou | Lidos todos os textos, `alt`, `aria-label` e o título em inglês: nada da interface em português. Só as telas do app, com aviso na página. |
| CA5 | passou | Sem rolagem horizontal da página, corte ou sobreposição nas quatro larguras e nos dois idiomas. "1min35s" ocupa uma linha: 229 de 512px em 1440px e 153 de 308px em 360px. |
| CA6 | passou | Os sete itens do índice, progresso, troca de idioma nos dois sentidos, próxima história (Volkswagen) e volta ao portfólio funcionam. Sem erro novo no console. |
| CA7 | passou | O diff da `index.html` só troca o `kl` do cartão e a entrada correspondente de `EN`. |

Coerência dos números: 17% (capítulo 01 e M.01), 24%, 13% e 2min45s para 1min35s (M.02 e capítulo 06) e 83% (M.03, capítulo 06 e cartão) são iguais em toda a página e nos dois idiomas.

Regressão: na página inicial, o cartão abre pelo teclado e pelo link e exibe o mesmo que na `main` em 1440, 768 e 390px. Com movimento reduzido, nenhum bloco fica oculto. Nenhuma imagem ou CSS mudou.

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | O +37% na taxa de recuperação de senha aparece só no capítulo 06; o M.03, que trata do tema, cita apenas os 83%. O número também não foi confirmado pelo Gabriel (registrado na spec). Reproduzir: comparar o M.03 com o último bloco do capítulo 06. Sugestão: confirmar o número e citá-lo no M.03, ou retirá-lo. | product-manager |

### Problemas que já existiam

- O cartão da página inicial mostra "−83%" sem dizer de quê, como todos os outros.
- Em inglês, em 360px, "← Portfolio" quebra em duas linhas na navegação.
- Rótulos pequenos em `--on3` e `--pi3` têm contraste baixo, como registrado no design system.

### Não testado e por quê

- Veracidade dos números: dependem do Gabriel, não há fonte no repositório.
- Fontes do Google, Clarity e Vercel Insights: indisponíveis no teste local. A serifada foi vista com a fonte reserva, então as quebras de linha podem variar um pouco.
- Safari, Firefox, aparelho físico e leitor de tela: não disponíveis.
- Vídeo de impacto: fora do escopo.
