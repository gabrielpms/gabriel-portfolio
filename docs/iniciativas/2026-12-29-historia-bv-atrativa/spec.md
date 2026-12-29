# História do BV mais atrativa

**Pedido do Gabriel:** "Tem como tornar o case de BV mais atrativo?" (29/12/2026). Vale para a página e para a cena do BV no vídeo; a cena é feita em outra iniciativa (`2026-12-28-video-de-impacto`), com a mesma metáfora.

## Problema e objetivo

A página já está no padrão visual das outras histórias, mas quase tudo nela é estático e textual:

- a abertura é um diagrama denso, em fundo claro, com fonte e cores de outro material; no celular os textos dele não são legíveis;
- a virada do projeto (da taxa de juros ao ecossistema) só é contada em texto;
- três dos seis movimentos são só título e parágrafo, em sequência quase sem imagem;
- jornada, produto e roadmap aparecem como capturas com texto desfocado, que ocupam espaço e contam pouco.

Quem abre a história deve entender a virada em poucos segundos, sem ler um parágrafo, e ter algo para explorar.

## Escopo

- Inclui: `cases/banco-bv.html`.
- Não inclui: `index.html`, outras histórias, vídeo, números ou afirmações novas.

## Comportamento

### 1. Abertura: do "%" ao ecossistema

Substitui a imagem estática depois do cabeçalho. Uma cena em HTML/SVG, no visual do site, com dois estados:

- **Antes:** banco e cliente separados pela concessionária; "%" como único diferencial.
- **Depois:** o "%" se abre em quatro produtos ligados ao cliente, no centro: Concierge, Melhor cotação, Área do cliente e Fideliza BV.

Ao entrar na tela, passa uma vez de Antes para Depois. Um controle "Antes / Depois" deixa a pessoa voltar e rever; ao usá-lo, a troca automática não acontece mais.

### 2. Mapa do ecossistema explorável

No M.06. Reconstrução em HTML/SVG do mapa (`assets/img/bv-ecossistema.webp`), nas três etapas (Consideração e aquisição, Ativação e conversão, Pós-venda). Escolher um produto acende o produto e as ligações dele, e mostra a etapa e com o que se conecta. No celular, as etapas ficam empilhadas e legíveis, sem miniatura. Só usa nomes e ligações que estão no mapa. "Ver mapa original" abre a imagem na ampliação.

### 3. Roadmap por horizontes

No M.06. Cinco produtos por três horizontes, em HTML, com as fases do roadmap aprovado preenchidas por produto. A entrada acende H1, depois H2, depois H3. Nenhum conteúdo das fases.

| Produto | H1 | H2 | H3 |
| --- | --- | --- | --- |
| Concierge | fases 1 e 2 | 3 e 4 | 5 e 6 |
| Melhor cotação | 1, 2 e 3 | 4 e 5 | 6 |
| Área do cliente | 1, 2 e 3 | 4 e 5 | 6 e 7 |
| Pagamentos | 1 | 2 | 3 |
| Fideliza BV | 1, 2 e 3 | 4 | 5 |

As capturas da jornada, do produto e do roadmap viram uma faixa menor de "artefatos originais" e continuam na ampliação, com a nota do desfoque.

### 4. Movimentos com ritmo

M.01, M.03 e M.04, que tratam do time, ganham tratamento visual próprio e deixam de ser blocos de texto soltos. A ordem dos seis movimentos e os textos não mudam. As fotos de trabalho com o cliente ganham mais destaque.

## Conteúdo

Textos dos capítulos e números iguais aos da `main`. Textos novos só em rótulos, controles, legendas e descrições, todos com par em `EN`. Nomes de produto em inglês: Concierge, Best quote, Customer area, Payments, Fideliza BV.

Cores dos produtos, aproximadas do mapa: Concierge `#5E426E`, Melhor cotação `#D88A39`, Área do cliente `#E56070`, Pagamentos `#6A9175`, Fideliza BV `#5495A2`. Podem ser ajustadas para dar contraste, mantendo o matiz. São acento: fundo e tipografia são os do design system.

## Critérios de aceite

- [ ] CA1: a abertura mostra os dois estados; a troca automática ocorre uma vez, e o controle funciona por mouse, toque e teclado, com o estado anunciado.
- [ ] CA2: no mapa, cada um dos quatro produtos pode ser escolhido por mouse, toque e teclado; ligações e etapas conferem com `bv-ecossistema.webp`.
- [ ] CA3: o roadmap confere com a tabela acima.
- [ ] CA4: em 390px e 360px, todo texto da abertura, do mapa e do roadmap tem pelo menos 12px e nada é cortado.
- [ ] CA5: textos dos capítulos e números iguais aos da `main`; nada de estratégia do cliente além do que a página já publica.
- [ ] CA6: as sete imagens continuam acessíveis na ampliação, com numeração, foco e "Aproximar" funcionando.
- [ ] CA7: tudo em português e inglês, inclusive `alt`, `aria-label` e textos que mudam com a interação; trocar o idioma no meio da interação não mistura idiomas.
- [ ] CA8: com movimento reduzido, os estados trocam sem animação; sem JavaScript, o estado final e todo o conteúdo ficam visíveis.
- [ ] CA9: sem rolagem horizontal da página em 1440, 768, 390 e 360px, nos dois idiomas.
- [ ] CA10: contraste de pelo menos 4,5:1 nos textos novos; foco visível.
- [ ] CA11: sem biblioteca externa; animação só com `transform`, `opacity` ou traço de SVG, sem laço contínuo.
- [ ] CA12: índice, progresso, idioma e próxima história funcionam; sem erros no console causados pela página.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | sim | Protótipo navegável em `prototipo/` e `design.md` |
| frontend | sim | `cases/banco-bv.html` |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: profundidade de rolagem e cliques nos controles da abertura e do mapa, comparados com o período anterior.

## Decisões e suposições

- "Mais atrativo" foi lido como mais visual e interativo, sem mudar a história nem os fatos. A referência de gosto são as interfaces animadas que ele aprovou no vídeo.
- Os produtos aparecem como mapa e módulos, não como telas: não há telas do BV no material, e desenhá-las seria inventar o que foi entregue.
- As capturas ficam, porque comprovam o trabalho, mas deixam de conduzir a página.
- Com movimento reduzido, a abertura já começa em Depois; o controle continua disponível.
- O mapa interativo não traz o parágrafo da Área do cliente nem as três ideias abaixo de "Dados relacionais"; ficam no mapa original, na ampliação.
- "Relação direta e produtos integrados." é frase nova e resume o capítulo 02. Aprovada pelo PM, sujeita ao olhar do Gabriel.
