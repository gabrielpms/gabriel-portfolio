# QA

## Rodada 1, 2027-01-01: aprovado

Branch comparada com a `origin/main` no Chromium (Playwright), abrindo no idioma padrão (inglês) e trocando para PT e de volta para EN, em 1440, 768 e 390px.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Parágrafo, legenda e rodapé ("Design Leader", "© 2027") iguais à spec em PT e EN, após cada troca de idioma, nas três larguras. |
| CA2 | passou | Na busca em `index.html` e `cases/`, "IC" só aparece no parágrafo do "Sobre" (texto e dicionário), ligado a Wine.com.br e Autoglass. |
| CA3 | passou | Tirando os textos previstos na spec, o conteúdo da página é igual ao da `main` nos dois idiomas. `cases/` não tem diferença. Avanade segue como Head of Design. |
| CA4 | passou | Sem rolagem lateral nem corte nos textos alterados. O parágrafo ganha uma linha (cerca de 26px) em 1440 PT e EN, 768 EN e 390 PT; o painel cresce junto. |

Console: nenhum erro novo em relação à `main`.

### Falhas

Nenhuma.

### Problemas que já existiam

| Gravidade | Problema e como reproduzir | Responsável |
| --- | --- | --- |
| baixa | Em 768 e 390px, no fim da página, o botão flutuante "Perguntas" cobre o título à direita do rodapé, agora "Design Leader". O botão e a posição do rodapé não mudaram nesta iniciativa. | designer e frontend |

A legenda da foto não é exibida em 390px, como na `main`.

### Não testado e por quê

- Fontes do Google, Clarity e Vercel Insights: hosts externos bloqueados no teste. A quebra de linha pode variar com as fontes reais.
- Outros navegadores e auditoria geral: fora do escopo pedido.
