# QA

## Rodada 1, 2027-01-01: aprovado

Testado no Chromium com cliques reais. Clarity simulado e hosts externos bloqueados.

| Critério | Resultado | O que foi observado |
| --- | --- | --- |
| CA1 | passou | A partir da Volkswagen, 15 cliques em "Próxima história" passam pelas 15 páginas de `cases/`, uma vez cada, na ordem da spec, e voltam à Volkswagen. Por ser um ciclo único, vale para qualquer ponto de partida. |
| CA2 | passou | Textos iguais aos da spec em PT e EN. Em 1440, 768, 390 e 360px, nenhum texto passa da borda, encosta na seta ou gera rolagem lateral. As oito capturas foram vistas. |
| CA3 | passou | O clique registra `proxima_flutter` uma vez. Nas outras 14, o evento corresponde ao destino. O link também abre pelo teclado. |

Nenhum erro de console.

### Falhas

Nenhuma.

### Problemas que já existiam

Nenhum encontrado neste escopo.

### Não testado e por quê

- Chegada do evento ao painel do Clarity: rede externa bloqueada. Conferir depois da publicação.
- "Flutter · PAM" com a Instrument Serif: a fonte externa não carregou, e as capturas usam a substituta.
- Safari e Firefox: não testados.
