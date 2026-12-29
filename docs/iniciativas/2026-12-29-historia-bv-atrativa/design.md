# Design: história do BV

Protótipo: `prototipo/index.html`. É a página inteira, com HTML, CSS, script e `EN` no formato final. O CSS novo está em um bloco só, no fim do `<style>`, a partir de "BV: cores dos produtos"; o script novo é o bloco "abertura, mapa e roadmap".

## Reaproveitado e novo

Reaproveitados: `.panel`, `.mvt`, `.shot`, `.cut`, `.pics`, `.text`, ampliação, `--grain`, tokens de cor e tipografia.

| Novo | Por quê |
| --- | --- |
| `.virada` | Nenhum componente mostra dois estados de uma cena |
| `.eco` / `.mapa` | Mapa explorável; a imagem não é legível no celular |
| `.road` | Tabela de fases por horizonte |
| `.eq` / `.dupla` | Cartão com desenho para os movimentos do time |
| `.orig` | Faixa menor para as capturas |

Cores, com o matiz do mapa e clareadas para receber texto `--pink`: Concierge `#B08FC4`, Melhor cotação `#E09A4E`, Área do cliente `#EE7A87`, Pagamentos `#86B092`, Fideliza BV `#67AAB8`. Contraste do texto: de 6,4 a 7,6:1. São exclusivas desta história e não entram no design system.

## 1. Abertura

**Ideia:** o "%" já é o diagrama. O anel de cima é o banco, o de baixo é o cliente e a barra entre eles é a concessionária. Na virada, a barra some, os anéis se encontram, o do banco se abre em volta do cliente e solta os quatro produtos.

- Cena quadrada, medida em `cqw` (1 = 1% do lado). No desktop, até 630px ou 50vw, com texto e controle à esquerda. Até 900px: texto, cena (até 560px) e controle, centralizados. Em 390 × 844 a cena inteira cabe na tela.
- Anéis de 44, a ±25 do centro. Barra de 106 × 8,8 a 55°. Depois: anel do banco em escala 2,18 e opacidade .2, cliente de 31, produtos de 29 a ±27.
- **Tempos:** espera 1,7s com 60% da cena visível e troca uma vez. Barra .5s; anéis .8s e 1,25s; cliente aos .55s; produtos aos .78s, com 90ms entre eles; total de cerca de 2s. A volta leva cerca de 1,2s.
- Se a cena sair da tela antes da troca, a espera recomeça. Qualquer clique no controle encerra a troca automática.
- O texto antigo sai em .16s antes de o novo entrar, para não se sobreporem.
- A cena é `aria-hidden`; a descrição fica em `#vdesc` (`aria-live`), e os botões usam `aria-pressed`.
- **Movimento reduzido:** abre direto no "Depois", sem troca automática. O controle troca sem animação.
- **Sem JavaScript:** "Depois" fixo, sem controle.

## 2. Mapa

- Começa com Concierge escolhido, para mostrar como funciona. Sempre há um produto escolhido.
- Estados do produto: escolhido (cor cheia, texto escuro), ligado (borda e fundo na cor dele), não ligado (borda apagada). Outros nós ligados recebem a borda da cor escolhida. A etapa do produto fica mais clara.
- Produto é pílula, como no original, exceto a Área do cliente, que contém três itens. Os demais nós são retângulos.
- As linhas saem do produto escolhido em .9s, por `stroke-dashoffset`.
- **Encaixe:** nós e linhas usam a mesma grade, então não dependem de medição em JavaScript. São 880 × 586 a partir de 600px de contêiner e 320 × 812 abaixo disso, com largura máxima de 440px. Ao mover um nó, ajuste a linha no SVG da mesma versão.
- São 14 ligações do original. A de Melhor cotação com Área do cliente passa pelo ícone de dados e usa dois traços, por isso há 15 grupos por SVG.
- **Celular:** etapas empilhadas. O quadro com etapa e conexões acompanha a rolagem na base da tela (`sticky`) até 700px.
- Ficaram só no mapa original: o parágrafo da Área do cliente e as três ideias abaixo de Dados relacionais.
- **Sem JavaScript:** mapa completo e os quatro quadros visíveis.

## 3. Roadmap e artefatos

- `<table>` real, com três posições por horizonte e a posição vazia visível, como no original.
- H1, H2 e H3 acendem com .6s entre eles, uma vez, com 35% da tabela visível. Cada bloco leva .7s.
- Artefatos em três miniaturas 4:3, também no celular; abrem na ampliação.
- A ampliação segue a nova ordem da página: oficinas (1 e 2), mapa (3), jornada, produto, roadmap (4 a 6), time (7).

## 4. Movimentos

- M.01: sete círculos sobre duas bases (sete pessoas; bases operacionais e estratégicas).
- M.03: dois círculos com interseção (líderes e designers). M.04: três círculos com centro em comum (os três traços do perfil). Lado a lado no desktop, empilhados até 680px de contêiner.
- M.02: fotos de até 640px de altura, até perto da margem do painel; no celular, uma por linha.

## Textos novos

| Português | Inglês |
| --- | --- |
| Do % ao ecossistema | From % to an ecosystem |
| entre o banco e o cliente, | between bank and customer, |
| a concessionária. | the dealership. |
| Único diferencial: a taxa. | Only differentiator: the rate. |
| o cliente no centro, | the customer at the center, |
| ligado a quatro produtos. | linked to four products. |
| Relação direta e produtos integrados. | A direct relationship and integrated products. |
| Concessionária | Dealership |
| Melhor cotação | Best quote |
| Área do cliente | Customer area |
| Pagamentos | Payments |
| Estado da cena | Scene state |
| Antes | Before |
| Depois | After |
| Antes: banco e cliente separados pela concessionária, com a taxa como único diferencial. | Before: bank and customer separated by the dealership, with the rate as the only differentiator. |
| Depois: o cliente está no centro, ligado a Concierge, Melhor cotação, Área do cliente e Fideliza BV. | After: the customer is at the center, linked to Concierge, Best quote, Customer area and Fideliza BV. |
| Exemplo de visão de ecossistema do BV, da consideração ao pós-venda. | Example of BV's ecosystem vision, from consideration to post-sale. |
| Escolha um produto para ver as ligações. | Choose a product to see its connections. |
| Ver mapa original | View original map |
| Mapa do ecossistema | Ecosystem map |
| Consideração / Aquisição | Consideration / Acquisition |
| Atrair e personalizar | Attract and personalize |
| Ativação / Conversão | Activation / Conversion |
| Qualificar e converter | Qualify and convert |
| Pós-venda | Post-sale |
| Fidelizar | Build loyalty |
| Oferta por CPF | Offer by CPF |
| Dados | Data |
| Oferta digital / Oferta de valor | Digital offer / Value offer |
| 1. Oferta por perfil | 1. Offer by profile |
| 2. Acompanhamento de proposta | 2. Proposal tracking |
| 3. Fluxo de pagamento | 3. Payment flow |
| Dados relacionais | Relational data |
| Gestão pós-venda | Post-sale management |
| Cliente BV | BV customer |
| Novo cliente | New customer |
| Etapa | Stage |
| Conecta com | Connects with |
| Área do cliente, por dados | Customer area, through data |
| Melhor cotação, por dados | Best quote, through data |
| As fases de cada produto, numeradas, do primeiro ao terceiro horizonte. | Each product's phases, numbered, from the first to the third horizon. |
| Fase | Phase |
| Artefatos originais | Original artifacts |

`Imagem do projeto` saiu do `EN`, porque a seção que a usava foi substituída.

## Design system

Proposta, se o Gabriel aprovar: registrar `.eq` como opção para movimento sem imagem. Os outros componentes são específicos desta história.
