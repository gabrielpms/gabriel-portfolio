# QA

## Rodada 1, 2027-01-01: aprovado

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | Anos, empresa, cargo e texto idênticos aos da spec em português e inglês, abrindo em cada idioma e trocando pelo seletor nos dois sentidos, em 1440, 768 e 390px. |
| CA2 | passou | As 7 etapas anteriores (texto, classe e estilo), o título com "dezenove anos", os números e a legenda são iguais aos da `main` nos dois idiomas. No `index.html`, o diff só acrescenta a etapa e duas entradas em `EN`. |
| CA3 | passou | Espaçamento, divisória, alinhamento, largura e tipografia iguais aos da Wine.com.br; distância até a legenda igual à da `main` (28px). Sem corte nem rolagem lateral nas três larguras, medido e conferido nas capturas. |

### Falhas

Nenhuma.

### Problemas que já existiam

- Baixa: um recurso local responde 404 no servidor de teste, igual na `main`. Não investigado; nenhum erro novo no console.
- Baixa: em 390px, trocar de português para inglês nessa seção ajusta a rolagem em 30px e esconde o menu, que só volta ao rolar para cima. Igual na `main`. Responsável: front-end.

### Não testado e por quê

- Áreas fora da seção Experiência e páginas de `cases/`: fora do escopo desta rodada, e o diff não as altera.
