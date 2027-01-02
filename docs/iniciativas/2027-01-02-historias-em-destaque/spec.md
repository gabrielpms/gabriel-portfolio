# Três histórias em destaque na página inicial

**Pedido do Gabriel:** em 2027-01-01 pediu uma proposta de 3 histórias de liderança para destacar. Em 2027-01-02: "Como isso ficaria no site?". 

## Problema

As 15 histórias só aparecem depois de abrir uma das 3 categorias, e antes delas há um vídeo. Quem faz triagem rápida pode sair sem ver nenhum resultado.

## Solução

Uma pergunta curta, "Está com pouco tempo?", que surge 1 minuto depois do vídeo para quem ainda não abriu nenhuma história. Quem responde "Sim" vê três histórias e vai direto à página de cada uma.

### Quando aparece (Gabriel, 2027-01-02: "1 min depois do vídeo, acho que pode distrair o usuário do vídeo")

- Nunca enquanto o vídeo está na tela. O minuto conta a partir do fim do vídeo ou de quem o pulou.
- Quem não recebe o vídeo (movimento reduzido, economia de dados, já visto na visita): conta a partir do momento em que as categorias aparecem na tela.
- Conta só com a aba visível. "Ver o vídeo" cancela a contagem e esconde a pergunta; ela recomeça quando o vídeo sai.
- Abriu uma história, por qualquer link da página: a pergunta não aparece mais na visita. O mesmo para quem volta de uma história e para quem já respondeu ou fechou.
- Com um painel aberto (categoria, perguntas, depoimentos), espera o painel fechar.
- O tempo fica em uma constante só, fácil de trocar.

### Onde aparece

Flutua na parte de baixo da tela, porque depois de 1 minuto a pessoa pode já estar em outra seção. Não empurra o conteúdo, não rouba o foco e não cobre o menu nem o botão "Perguntas" do celular. Tem × também antes da resposta.

| Ordem | História | Número | Legenda |
| --- | --- | --- | --- |
| 1 | Flutter · PAM (`/cases/flutter`) | 4,85/5 | de satisfação do time |
| 2 | Santander Way (`/cases/santander`) | +30% | transações de quem usa o app |
| 3 | GetNinjas (`/cases/getninjas`) | 15% | de ROI estimado em 2 anos |

Seleção e ordem do Gabriel (2027-01-02): "Coloque Flutter, Santander e GetNinjas". Ele não disse qual Flutter; ficou a PAM, que já estava no protótipo que ele viu.

**Pergunta antes das histórias** (Gabriel, 2027-01-02: "as opções deveriam aparecer se o usuário responder que está com pouco tempo"). Fechada, é uma pílula: "Está com pouco tempo?", "Sim" e ×. Ao tocar em "Sim", abre no lugar com o título "Comece por estas três" e um × para fechar. Quem não está com pressa segue sem responder.

**Tamanho** (Gabriel, 2027-01-02: "achei um pouco grande", sobre a versão anterior): em 390px, 44px fechada (antes 78) e cerca de 206px aberta (antes 449).

Os números vêm das páginas das histórias; nenhum dado novo.

## Limites

- Ordem das seções, vídeo e categorias não mudam (decisão do Gabriel em 2026-12-30).
- Na interface, "histórias", nunca "cases".
- Textos em português e inglês.

## Critérios de aceite

- [ ] CA1: a pergunta segue todas as regras de "Quando aparece".
- [ ] CA2: cada cartão abre a história certa, por mouse, toque e teclado, e conserva o idioma.
- [ ] CA3: números iguais aos das páginas das histórias, nos dois idiomas.
- [ ] CA4: sem corte nem rolagem lateral em 1440, 768, 390 e 360px; contraste mínimo de 4,5:1.
- [ ] CA5: a pergunta não muda a rolagem nem o foco; vídeo, categorias, painel e eventos existentes funcionam como antes.
- [ ] CA6: a exibição da pergunta, o "Sim" e o clique em cada cartão têm evento próprio de medição (arquivo de medição com nome novo).
