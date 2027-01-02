# Três histórias em destaque na página inicial

**Pedido do Gabriel:** em 2027-01-01 pediu uma proposta de 3 histórias de liderança para destacar. Em 2027-01-02: "Como isso ficaria no site?". 

## Problema

As 15 histórias só aparecem depois de abrir uma das 3 categorias, e antes delas há um vídeo. Quem faz triagem rápida pode sair sem ver nenhum resultado.

## Solução

Uma faixa curta na seção Histórias (`#impacto`), entre o vídeo e as categorias, com a pergunta sempre visível. Enquanto o vídeo toca, ela fica logo abaixo dele; depois do vídeo, é a primeira coisa depois do título, com as categorias em seguida. Três cartões, cada um leva direto à página da história.

| Ordem | História | Número | Legenda |
| --- | --- | --- | --- |
| 1 | Flutter · PAM (`/cases/flutter`) | 4,85/5 | de satisfação do time |
| 2 | Santander Way (`/cases/santander`) | +30% | transações de quem usa o app |
| 3 | GetNinjas (`/cases/getninjas`) | 15% | de ROI estimado em 2 anos |

Seleção e ordem do Gabriel (2027-01-02): "Coloque Flutter, Santander e GetNinjas". Ele não disse qual Flutter; ficou a PAM, que já estava no protótipo que ele viu.

**Pergunta antes das histórias** (Gabriel, 2027-01-02: "as opções deveriam aparecer se o usuário responder que está com pouco tempo"). Fechada, é uma pílula centralizada: "Está com pouco tempo?" e "Sim". Ao tocar, abre no lugar com o título "Comece por estas três" e um × para fechar. Quem não está com pressa segue sem responder.

**Tamanho** (Gabriel, 2027-01-02: "achei um pouco grande", sobre a versão anterior): em 390px, 44px fechada (antes 78) e cerca de 206px aberta (antes 449).

Os números vêm das páginas das histórias; nenhum dado novo.

## Limites

- Ordem das seções, vídeo e categorias não mudam (decisão do Gabriel em 2026-12-30).
- Na interface, "histórias", nunca "cases".
- Textos em português e inglês.

## Critérios de aceite

- [ ] CA1: a pergunta aparece, e "Sim" abre os três cartões, durante o vídeo, depois dele e para quem volta de uma história.
- [ ] CA2: cada cartão abre a história certa, por mouse, toque e teclado, e conserva o idioma.
- [ ] CA3: números iguais aos das páginas das histórias, nos dois idiomas.
- [ ] CA4: sem corte nem rolagem lateral em 1440, 768, 390 e 360px; contraste mínimo de 4,5:1.
- [ ] CA5: vídeo, categorias, painel e eventos existentes funcionam como antes.
- [ ] CA6: o "Sim" e o clique em cada cartão têm evento próprio de medição (arquivo de medição com nome novo).
