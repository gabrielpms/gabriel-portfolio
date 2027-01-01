# Sequência de "Próxima história"

**Origem:** sugestão nossa, que o coordenador entendeu como aceita pelo Gabriel em 2027-01-01. A confirmação vem com o ok para publicar.

## Problema

Nenhuma história leva à Flutter PAM, e só ela leva à de Cadastro e acesso. As duas histórias do cargo atual ficam fora da navegação.

## Mudança

Em `cases/avanade.html`, "Próxima história" passa de Volkswagen para Flutter PAM. As demais não mudam: Flutter PAM já leva a Cadastro e acesso, que já leva à Volkswagen. As 15 formam um único ciclo.

Ordem: Volkswagen, GetNinjas, Involves Design System, Wine, Zé Delivery, Ferramentas contínuas, Ferramentas rápidas, Plots, Coops, Santander Way, Banco BV, Involves, Avanade, Flutter PAM, Flutter Cadastro e acesso.

| Português | Inglês |
| --- | --- |
| Flutter · PAM | Flutter · PAM |
| De um time sem direção a um time integrado ao produto. | From a team without direction to a team integrated with product. |

## Critérios de aceite

- [ ] CA1: seguindo "Próxima história" a partir de qualquer página, passa-se pelas 15 uma vez e volta-se à primeira.
- [ ] CA2: o bloco da Avanade mostra os textos acima nos dois idiomas, sem corte em 1440, 768, 390 e 360px.
- [ ] CA3: o clique registra `proxima_flutter`.

Participam front-end e QA (parecer em `qa.md`).
