# Três histórias em destaque na página inicial

**Pedido do Gabriel:** em 2027-01-01 pediu uma proposta de 3 histórias de liderança para destacar. Em 2027-01-02: "Como isso ficaria no site?". A seleção ainda não foi confirmada por ele.

## Problema

As 15 histórias só aparecem depois de abrir uma das 3 categorias, e antes delas há um vídeo. Quem faz triagem rápida pode sair sem ver nenhum resultado.

## Solução

Uma faixa curta na seção Histórias (`#impacto`), entre o vídeo e as categorias, com a pergunta sempre visível. Enquanto o vídeo toca, ela fica logo abaixo dele; depois do vídeo, é a primeira coisa depois do título, com as categorias em seguida. Três cartões, cada um leva direto à página da história.

| Ordem | História | Ângulo | Número | Legenda |
| --- | --- | --- | --- | --- |
| 1 | Santander Way (`/cases/santander`) | Liderança em escala | +30% | de transações dos clientes que usam o app. 13 designers em 4 frentes. |
| 2 | Flutter · PAM (`/cases/flutter`) | Liderança de pessoas | 4,85/5 | de satisfação do time, com 100% de adesão ao PDI. |
| 3 | Avanade (`/cases/avanade`) | Estruturação de time | 12 | designers com processo e PDI em 5 meses, com 2 promoções e quase nenhuma saída. |

**Pergunta antes das histórias** (Gabriel, 2027-01-02: "as opções deveriam aparecer se o usuário responder que está com pouco tempo"). Fechada, a faixa mostra "Está com pouco tempo?", "Mostro 3 histórias para começar." e o botão "Sim". Ao tocar, abre no lugar com o título "Comece por estas três." e o botão vira "Fechar". Quem não está com pressa segue sem responder. Link do cartão: "Ler a história".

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
