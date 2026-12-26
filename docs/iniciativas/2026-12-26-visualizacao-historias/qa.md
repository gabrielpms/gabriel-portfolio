# QA

## Rodada 1, 2026-12-26: reprovado

Dois pontos impedem a aprovação: as imagens antigas da história, que não atendem ao CA4, continuam no site, e a ampliação deixa a tela menor do que na página na maioria dos celulares. O resto está sólido.

Testado no Chromium, em português e inglês, com 1440, 1024, 900, 768, 390, 360 e 320px de largura.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A primeira tela vem antes do capítulo 01: em 1440px, a 856px do topo (capítulo a 1898px); em 390px, a 581px (capítulo a 1431px). |
| CA2 | passou | Os cinco movimentos ficam abertos sem clique. M.01 a M.04 têm a tela correspondente junto do texto; M.05 é só texto. |
| CA3 | passou | Movimentos: 320px em 1440px; em 390px, 241px (M.01), 282px (M.02 e M.03) e 290px (M.04). Arquivos com 738px, mais que o dobro. Em 360px, M.01 cai para 216px, fora do critério. |
| CA4 | falhou | As cinco imagens novas estão limpas, no conteúdo e nos metadados. As quatro antigas da história, sem uso na página, continuam em `assets/img/` e seguem acessíveis por endereço direto. |
| CA5 | falhou em parte | Mecânica correta: as 10 entradas abrem a tela certa; anterior, próxima e fechar funcionam por mouse, teclado e toque; Esc e clique ou toque fora fecham; o foco circula e volta à origem, e a página não se desloca. Falha no resultado: em telas baixas, a imagem ampliada é menor que a da página. |
| CA6 | passou | Textos, `alt` e `aria-label` corretos nos dois idiomas, inclusive com a ampliação aberta. Nenhum texto em português na versão em inglês. |
| CA7 | passou | Sem rolagem horizontal nem corte em 1440, 768, 390 e 360px, incluindo a grade de resultados. |
| CA8 | passou | Cinco WebP com `width` e `height`, 197 KB no total. Carga preguiçosa fora da abertura. Salto de layout de 0,002. |
| CA9 | passou | Os sete links do índice, a barra de progresso, a troca de idioma, a próxima história e a volta ao portfólio funcionam. Console sem erros. |
| CA10 | passou | Comparação de todo o texto com a `main`: capítulos e números idênticos. Só mudaram legendas, rótulos e controles. As traduções existentes não mudaram. |
| CA11 | passou | Sem JavaScript, tudo fica visível e cada tela é um link para a imagem. Com movimento reduzido, não há animação e a navegação na ampliação é imediata. |

### Falhas

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| alta | **CA4: imagens antigas da história ainda publicadas.** Nenhuma página as usa mais. Já existiam na `main`, mas o critério vale para toda imagem publicada, e esta entrega as deixou sem uso. Remover as quatro de `assets/img/`. | frontend |
| alta | **A ampliação reduz a tela.** Abrir "Início" ou M.02 com a altura que sobra quando a barra do navegador está visível. Larguras de "Início", na página e ampliada: 390x664, 296 e 236px; 360x640, 274 e 224px; 393x727, 299 e 269px; 844x390, 340 e 187px; notebook 1366x650, 375 e 299px. Só cresce com altura de sobra (390x844: 296 e 328px). A imagem é limitada pela altura da janela. Sugestão: definir o tamanho pela largura e permitir rolagem vertical dentro da ampliação. | designer define, frontend implementa |
| média | **Legenda cortada na ampliação com texto a 200%.** Em 390x844, com o texto dobrado, só a primeira linha da legenda e parte da segunda aparecem, sem rolagem. A altura é fixa em 96px. Com o texto normal, a legenda de quatro linhas em português já passa 12px dessa altura em 360x640, ainda sem corte visível. | frontend |
| baixa | **Rótulo "M.05" com contraste de 4,2:1** no ponto mais claro do degradê verde; o mínimo é 4,5:1. | frontend |
| baixa | **Com texto a 200% em 390px, os dados do projeto no cabeçalho** passam da borda e encostam no limite do painel. A causa é a nova grade de duas colunas. | frontend |
| baixa | **Em 320px, os cartões de resultado passam 3px da área do painel** à direita. Fora das larguras do critério e bem melhor que na `main`. | frontend |
| baixa | **A nota diz "Nome, CPF e cartão são fictícios"**, mas o CPF aparece todo mascarado por pontos. Sugestão: "Nome e cartão são fictícios; CPF oculto." | product-manager |

### Imagens e retoques

- As cinco telas foram comparadas com as originais. As diferenças se limitam ao nome, ao final do cartão e ao CPF. "Bateu Ganhou" não foi alterada.
- Tipografia, cor, alinhamento e textura acompanham o entorno; não há emenda visível em tamanho ampliado.
- Nenhum documento, código ou mensagem de commit da branch contém os dados originais.

### Contraste e foco

- Textos novos: de 5,6:1 a 15,8:1 sobre claro e menta; 8,9:1 na abertura; 6,3:1 no texto de M.05.
- Contorno de foco visível em todas as telas: menta sobre verde e escuro, verde sobre claro.

### Fidelidade

Segue o protótipo e o design system. Os dois ajustes pedidos na spec foram feitos: o botão de ampliar não cobre a tela, e texto e legenda de M.02 e M.03 estão agrupados e centralizados.

### Problemas que já existiam

- Contraste baixo em rótulos de capítulo, itens inativos do índice (2,7:1) e rótulos sobre verde (3,2:1).
- Em 320px, ou com texto a 200% em 390px, o botão EN da navegação sai da tela.
- Remover as imagens antigas não as apaga do histórico do Git, que é público. Reescrever o histórico é decisão do Gabriel.

### Não testado e por quê

- Safari (iOS e macOS) e Firefox: só há Chromium no ambiente. Vale conferir a ampliação e o gesto de passar telas em um iPhone.
- Aparelhos físicos e leitores de tela: indisponíveis. Toque e giro foram simulados; nomes, papéis e foco foram verificados no código e no navegador.
- Google Fonts, Clarity e Vercel: bloqueados no ambiente. As capturas usaram fontes locais equivalentes.
- Comportamento na Vercel, incluindo cache e `.vercelignore`: só depois da publicação.
