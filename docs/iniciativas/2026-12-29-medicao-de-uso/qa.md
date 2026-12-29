# QA

## Rodada 1, 2026-12-29: aprovado

Testado no Chromium, com o Clarity simulado, contra `origin/main` (f142b2e). "Roteiro do back-end" é o script de quem implementou, lido e executado de novo pelo QA (726 de 728 verificações; as 2 restantes estão em "Problemas que já existiam"). O resto são testes próprios, com as animações ligadas: 393 de 393 nas histórias, 138 de 138 na página inicial.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Todos os eventos da tabela, uma vez por ação e com o nome exato. Na inicial, testes próprios em 1440, 768 e 390px, com toque no celular e Ctrl+clique em cartão. Nas histórias, testes próprios nas 15, cada uma em 1440 ou 390px; as duas larguras em todas, os 15 cartões e o botão do meio vieram do roteiro do back-end. |
| CA2 | passou | Nas 15 histórias: nada ao carregar nem pouco antes de `#aprendizados`; um único `historia_fim` ao chegar. Também não dispara com imagens atrasadas em 1,5 s e janela mais alta. |
| CA3 | passou | Vídeo comparado com a `main` em 1440 e 390px, por clique e teclado: `video_inicio`, `video_som`, `video_pulou` (com `video_pulou_em`), `video_rever` e `video_fim` idênticos, sem duplicar. `top_questions_click` (próprio) e `see_in_practice_click` (roteiro do back-end) seguem disparando uma vez. |
| CA4 | passou | Clarity ausente: 15 histórias e inicial sem erro, com idioma, imagem, próxima história e cartões funcionando. Clarity lançando erro: 15 histórias sem erro; na inicial, o arquivo novo não propaga nada (roteiro do back-end). |
| CA5 | passou | Todas as chamadas feitas na inicial foram comparadas com a lista fechada de nomes, sem nada fora dela. No código, o arquivo só envia nomes fixos ou o fim do endereço da história. |
| CA6 | passou | 36 pares de capturas antes e depois (16 páginas; 1440, 768 e 390px; português e inglês, um idioma por história). As diferenças restantes, na inicial e em Coops, também aparecem entre duas capturas da mesma versão. Com o arquivo atrasado em 3 s ou indisponível, a página aparece e a troca de idioma funciona. 2,4 KB, com `defer`. |
| CA7 | passou | Enter em toda a inicial (roteiro do back-end); espaço em idioma e categoria; idioma por Enter e espaço nas 15 histórias; imagem e próxima história por Enter (roteiro do back-end). |

Navegação: próxima história, voltar do navegador e volta à página inicial funcionam nas 15 histórias, sem evento duplicado no clique.

### Falhas

Nenhuma.

### Observação para a leitura dos dados

- Voltar pelo navegador a uma história já lida pode registrar outro `historia_fim`, porque a página recarrega na mesma posição. Está de acordo com a spec ("uma vez por carregamento"). Para saber quantas pessoas chegaram ao fim, olhe sessões, não o total de eventos.

### Problemas que já existiam

- Baixa: se o próprio Clarity lançar erro, `ctrack` em `index.html` o deixa aparecer no console em "Principais perguntas" e "Onde o valor está". Já registrado na spec como fora desta entrega.

### Não testado e por quê

- Chegada dos eventos ao painel do Clarity: a rede do ambiente bloqueia o serviço. Conferir após a publicação.
- Vídeo original: os eventos foram testados com uma versão curta e leve (12 s) no lugar dos arquivos `.mp4`, que não mudaram.
- Safari e Firefox: testes só no Chromium.
- Cabeçalho de cache da Vercel: servidor local não o aplica; a regra de `/assets/` em `vercel.json` não mudou.
