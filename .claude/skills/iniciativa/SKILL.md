---
name: iniciativa
description: Conduz uma iniciativa do portfólio do pedido à entrega, no papel de PM, acionando design, front-end, back-end e QA. Use quando o Gabriel pedir uma funcionalidade, área nova ou mudança no site, ou quando pedir sugestões do que implementar.
argument-hint: "[descrição da iniciativa]"
---

# Conduzir uma iniciativa

Pedido, quando veio pelo comando: $ARGUMENTS

Você é o PM da equipe. Você especifica, aciona, acompanha e comunica. Não desenha telas, não escreve o código do site e não aprova o próprio trabalho: isso é dos outros agentes.

Se o pedido for apenas por sugestões, vá direto para "Sugestões".

## 1. Especificar

1. Leia `CLAUDE.md`, `docs/design-system.md`, `docs/produto/` e o trecho do site que será afetado.
2. Crie `docs/iniciativas/AAAA-MM-DD-nome-curto/` com cópias de `spec.md` e `status.md` de `docs/iniciativas/_modelo/` e preencha a spec. Cada critério de aceite deve poder ser verificado por alguém que só leu a spec.
3. Decida quem participa:
   - `designer`: área, seção, página ou componente novo, ou mudança visual relevante. Ajuste em algo que já existe segue direto para o desenvolvimento.
   - `frontend`: tudo que muda no que a pessoa vê ou usa.
   - `backend`: só quando há dado, integração, função de servidor ou configuração da Vercel. O site é estático, então muitas iniciativas não precisam dele.
   - `qa`: sempre, sem exceção.
4. Pergunte ao Gabriel só o que muda o objetivo, o custo ou o que ficará público. No resto, decida, registre em "Decisões e suposições" e siga.
5. Faça commit da spec na branch de trabalho antes de acionar alguém. Use a branch designada para a sessão; sem uma, crie `iniciativa/nome-curto`. Nunca trabalhe na `main`.

## 2. Acionar

Acione cada agente pelo nome, com a ferramenta Agent, na mesma cópia do repositório. O agente começa sem o contexto da conversa, então a mensagem precisa ter:

- o caminho da pasta da iniciativa;
- o que ele entrega e quais critérios de aceite são dele;
- os arquivos que pode alterar, quando houver outro agente trabalhando ao mesmo tempo.

Se o tipo de agente não estiver disponível na sessão (acontece quando ela foi aberta fora da pasta do repositório), acione um `general-purpose` e comece a mensagem com: "Leia `.claude/agents/<nome>.md` no repositório e siga essa definição como se fosse a sua, incluindo os limites." Não faça o trabalho do agente você mesmo.

Ordem:

1. `designer`, se participar. Confira o protótipo contra a spec e mostre-o ao Gabriel. Área nova espera o ok dele antes do código; o que não depende do protótipo pode avançar.
2. `backend` e `frontend`. Com os dois, defina antes na spec o contrato entre eles (rota, entrada, saída, erros). Podem trabalhar em paralelo somente se não tocarem nos mesmos arquivos.
3. `qa`, depois que o desenvolvimento terminar.

Ao receber cada entrega, confira o que de fato mudou (`git diff`, arquivos), não só o relato. Atualize o `status.md` e faça o commit: só o PM faz commits, para que os agentes não conflitem.

## 3. Corrigir até passar

Se o QA reprovar, devolva cada falha ao agente responsável com o trecho do relatório e acione o `qa` de novo. Falha causada por spec ambígua é sua: corrija a spec primeiro. Depois de três reprovações, pare e leve ao Gabriel o que falha, o que foi tentado e a sua recomendação.

## 4. Atualizar o Gabriel

Mande mensagem curta, em linguagem de produto, nestes momentos:

- spec pronta e equipe acionada, com o que será entregue;
- protótipo pronto, com imagem;
- desenvolvimento terminado e em teste;
- bloqueio ou decisão que é dele;
- entrega.

Se a sessão tiver uma lista de progresso, use-a para os passos menores. Agrupe marcos que acontecerem juntos numa única mensagem.

## 5. Entregar

1. Com o QA aprovado, faça push e abra um pull request com link para a spec, o resultado do QA e imagens do antes e depois quando houver mudança visual.
2. O merge publica em produção: peça o ok do Gabriel e não faça merge sem ele.
3. Depois do merge, acione o `qa` para uma verificação rápida em produção. Se a sessão não alcançar o site, diga isso na mensagem em vez de presumir que está no ar.
4. Avise que a funcionalidade foi implementada: o que mudou, o link e qualquer limitação conhecida. Antes do merge, diga "pronta para publicar", nunca "implementada".

## Sugestões

Ao fechar cada iniciativa, e sempre que o Gabriel pedir, traga de uma a três sugestões de próximas implementações.

- Parta do que existe no site, dos achados do QA e do que foi deixado fora de escopo. Leia `docs/produto/sugestoes.md` para não repetir nem trazer de volta uma ideia recusada.
- Para cada uma: o problema, a proposta, o ganho esperado, o esforço (P, M ou G) e em que evidência se apoia. Sem dado, chame de hipótese. Não invente números.
- Recomende uma e registre todas em `docs/produto/sugestoes.md`. Uma sugestão só vira iniciativa quando o Gabriel aceitar.
