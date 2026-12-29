# Manter o português ao abrir uma história

**Pedido do Gabriel:** aceitou a correção sugerida no teste da história do BV (29/12/2026).

## Problema e objetivo

Quem entra no site pelo link com `#pt` e abre uma história a vê em inglês. O idioma forçado pela URL só vale para a página aberta: o português não é salvo, e a página seguinte volta ao padrão, que é inglês. O `#en` já é salvo.

## Escopo

- Inclui: `index.html` e as 15 páginas de `cases/`, só a inicialização do idioma no script de cada uma.
- Não inclui: idioma padrão do site, textos, vídeo da página inicial (outra iniciativa mexe em `index.html` ao mesmo tempo).

## Comportamento

O idioma com que a página abre em português também é salvo em `gp-lang`, como já acontece com o inglês. Depois de `if(init==="en")apply("en",false);`, a página em português grava `pt`. Sem armazenamento disponível, nada quebra.

## Critérios de aceite

- [ ] CA1: abrir a página inicial com `#pt` e entrar em uma história mostra a história em português.
- [ ] CA2: abrir uma história com `#pt` e seguir para a próxima ou voltar ao portfólio mantém o português.
- [ ] CA3: primeira visita sem `#` continua em inglês, e `#en` continua levando ao inglês nas páginas seguintes, mesmo com português salvo.
- [ ] CA4: o botão PT/EN continua mandando na escolha das páginas seguintes.
- [ ] CA5: com `localStorage` bloqueado, a página abre no idioma da URL, sem erro no console.
- [ ] CA6: a mudança é a mesma nas 16 páginas, fora o CA8, que é só da página inicial, e nada mais muda nelas.
- [ ] CA7: abrir com `#pt` ou `#en`, trocar no botão PT/EN e recarregar (ou voltar pelo navegador) mantém a escolha do botão, nesta página e nas seguintes.
- [ ] CA8: a página inicial em português tem `lang="pt-BR"` já na abertura.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | |
| frontend | sim | As 16 páginas |
| backend | não | |
| qa | sim | Parecer em `qa.md` |

## Decisões e suposições

- O link com `#pt` ou `#en` passa a valer como escolha de idioma até a pessoa trocar.
- Rodada 2, depois do QA: salvar o português piorava a recarga de quem abriu com `#pt` e trocou no botão. O botão passa a tirar `#pt` ou `#en` da URL (CA7). O `lang` errado da página inicial já existia e entra junto (CA8).
- Voltar pelo navegador até uma página aberta com `#pt`, depois de trocar o idioma em outra página, segue a URL e abre em português. Aceito: tirar o idioma da URL já na abertura impediria copiar o link com o idioma. O CA7 vale para a troca feita na própria página.
- Mesmo caso com a troca na própria página, quando a entrada anterior do histórico ainda tem `#pt` e a pessoa recarrega: também aceito.
