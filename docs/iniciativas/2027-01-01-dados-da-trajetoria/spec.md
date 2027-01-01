# Dados da trajetória

**Pedido do Gabriel (2027-01-01):** "Na SKY, líder" e "Pode usar design leader".

## Problema

O "Sobre" diz que o Gabriel foi IC na SKY, e a "Experiência" diz que liderou 6 designers lá. A foto e o rodapé dizem Head of Design, que não é o cargo atual.

## Mudança, só em `index.html`

| Onde | Antes | Depois |
| --- | --- | --- |
| Legenda da foto e rodapé | Head of Design | Design Leader (igual nos dois idiomas) |
| Sobre, 3º parágrafo do texto, início | No produto in-house, além da experiência como IC na Wine.com.br, Autoglass e SKY, fui Head de Product Design na Involves (B2B SaaS) e hoje sou Design Manager na Flutter. | No produto in-house, além da experiência como IC na Wine.com.br e na Autoglass, liderei o time de design da SKY, fui Head de Product Design na Involves (B2B SaaS) e hoje sou Design Manager na Flutter. |
| O mesmo, em inglês | In in-house product, besides my experience as an IC at Wine.com.br, Autoglass and SKY, I was Head of Product Design at Involves (B2B SaaS) and today I'm a Design Manager at Flutter. | In in-house product, besides my experience as an IC at Wine.com.br and Autoglass, I led the design team at SKY, was Head of Product Design at Involves (B2B SaaS) and today I'm a Design Manager at Flutter. |
| Rodapé, ano | © 2026 | © 2027 |

O resto do parágrafo não muda. A chave em `EN` acompanha o texto novo.

## Não muda

Os cargos exercidos em cada empresa (linha do tempo, cartões e histórias), como Design Manager na Flutter e na Handmade e Head of Design na Avanade: são fatos, não o título do perfil.

## Critérios de aceite

- [x] CA1: textos exatos nos dois idiomas, inclusive trocando o idioma na página.
- [x] CA2: nenhum "IC" associado à SKY no site.
- [x] CA3: cargos por empresa iguais aos da `main`.
- [x] CA4: sem corte nem mudança de layout em 1440, 768 e 390px.

Participam front-end e QA (`qa.md`).

## Em aberto com o Gabriel

- Resolvido em 2027-01-01: ele foi IC por um tempo na SKY e a liderança conta de 2020, então os "6 anos" ficam. Ver `docs/iniciativas/2027-01-01-sky-de-ic-a-lider`.
- Antes de 2013: 5 anos em uma software house. Faltam nome, cargo e anos.
