# Medição de uso

**Pedido do Gabriel:** aceitou a sugestão 7 da lista de oportunidades: "Medir o que as pessoas abrem".

## Problema e objetivo

O Clarity e o Web Analytics da Vercel já contam visitas por página. Falta saber o que acontece entre elas: qual categoria atrai, de qual cartão vem o clique, se a história é lida até o fim e se alguém tenta falar com o Gabriel. Hoje só as perguntas, "Onde o valor está" e o vídeo têm evento próprio.

## Escopo

- Inclui: eventos no Clarity na página inicial e nas 15 histórias.
- Não inclui: mudança visual ou de texto, ferramenta nova, eventos na Vercel (exigem plano Pro), aviso de privacidade, painel próprio, partes exclusivas da história do BV.

## Comportamento

Nada muda para quem visita. Um arquivo novo, `assets/js/medicao-v1.js`, é carregado com `defer` nas 16 páginas e escuta os cliques por delegação no `document`, na fase de captura. Os eventos que já existem em `index.html` ficam como estão, com os mesmos nomes.

O nome do evento carrega o detalhe, porque o Clarity conta eventos por nome. `<slug>` é o fim do endereço da história (`/cases/<slug>`).

| Evento | Onde | Quando dispara |
| --- | --- | --- |
| `categoria_1`, `categoria_2`, `categoria_3` | inicial | clique no cartão da categoria (`.catcard`, `data-cat` começa em 0) |
| `cartao_<slug>` | inicial | clique em link para `/cases/<slug>`, fora da faixa "Está com pouco tempo?" |
| `pouco_tempo_visto` | inicial | a pergunta "Está com pouco tempo?" surge, uma vez por carregamento |
| `pouco_tempo_sim` | inicial | responde "Sim" e vê as três histórias |
| `destaque_<slug>` | inicial | clique em uma das três histórias da faixa |
| `depoimentos_aberto` | inicial | clique em `#tbtn` |
| `perguntas_celular` | inicial | clique em `.qafab` (o `top_questions_click` do outro botão não muda) |
| `conteudo_livro`, `conteudo_palestra`, `conteudo_podcast`, `conteudo_artigo` | inicial | clique em `a.it`, conforme a aba selecionada |
| `contato_linkedin` | inicial | clique no LinkedIn em `#contato` |
| `experiencia_linkedin` | inicial | clique no LinkedIn em `#experiencia` |
| `contato_email` | inicial | clique em `#copy` |
| `historia_fim` | histórias | `#aprendizados` entra na tela, uma vez por carregamento |
| `imagem_ampliada` | histórias | clique em `[data-shot]` |
| `proxima_<slug>` | histórias | clique em `a.nextp`, com o slug do destino |
| `idioma_pt`, `idioma_en` | todas | clique no idioma que ainda não está ativo |

Em 2027-01-02, `medicao-v4.js` acrescentou `pouco_tempo_visto`, `pouco_tempo_sim` e `destaque_<slug>` (iniciativa `2027-01-02-historias-em-destaque`).

Clique com o botão do meio em link conta como clique. Se o Clarity estiver bloqueado ou falhar, o site funciona igual, sem erro no console.

## Conteúdo

Nenhum texto novo.

## Critérios de aceite

- [x] CA1: cada evento da tabela dispara uma vez por ação, com o nome exato, em 1440px e 390px.
- [x] CA2: `historia_fim` não dispara sem rolar e dispara só uma vez, nas 15 histórias.
- [x] CA3: os eventos anteriores continuam com os mesmos nomes e sem duplicar.
- [x] CA4: com `window.clarity` ausente, tudo funciona e não há erro no console; se ele lançar erro, o arquivo novo não o propaga.
- [x] CA5: nenhum dado pessoal, texto digitado ou endereço completo é enviado; só os nomes da tabela.
- [x] CA6: nenhuma diferença visual, e o arquivo não bloqueia a página.
- [x] CA7: teclado (Enter) dispara o mesmo que o clique.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | sem mudança visual |
| frontend | não | |
| backend | sim | arquivo de medição e inclusão nas 16 páginas |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

Os nomes aparecem nos filtros e no painel do Clarity depois das primeiras visitas.

## Decisões e suposições

- Clarity, e não Vercel: eventos próprios da Vercel não existem no plano gratuito (documentação consultada em 2026-12-29).
- `/assets/` tem cache de um ano: mudança futura no arquivo exige nome novo (`medicao-v2.js`).
- Abertura de história por link direto já é contada como visita de página; `cartao_<slug>` mostra só a que veio da página inicial.
- As funções `ctrack` e `ctag`, que já existiam em `index.html`, não tratam erro lançado pelo próprio Clarity. É um caso improvável e o vídeo está em mudança em outra frente, então fica fora desta entrega.
- `historia_fim` indica que a pessoa chegou aos aprendizados, inclusive pelo índice de capítulos; não prova leitura completa.
