# Histórias antes da experiência (teste em preview)

**Pedido do Gabriel:** fazer um teste em preview para ver como fica trazer a área de cases antes da área de trajetória.

## Problema e objetivo

Hoje as histórias aparecem só depois de Experiência e Perfil de liderança. O teste mostra a página com os projetos logo após Atuação, para o Gabriel decidir se publica.

## Escopo

- Inclui: nova ordem das seções de `index.html` e o que depende dela (menu, numeração, cor dos painéis, rolagem).
- Não inclui: mudar textos, cartões, vídeo ou páginas de `cases/`; publicar em produção.

## Comportamento

Ordem: Início, Sobre, Atuação, **Histórias (`#impacto`)**, Experiência (`#experiencia`), Perfil de liderança (`#recursos`), Conteúdo, Contato.

- O menu segue a mesma ordem e marca a seção visível.
- Numeração: 02 · Impacto, 03 · Experiência, 04 · Perfil de liderança. 01 e 05 não mudam.
- Cores: Histórias segue verde, Experiência passa a escura (`ink`) e Perfil de liderança passa a verde, para não haver dois painéis verdes vizinhos.
- Ao atualizar a página, ou quando o vídeo dá lugar aos cartões, a pessoa continua onde estava. A lógica atual usa `#conteudo` como a seção logo abaixo das histórias; agora essa seção é `#experiencia`.

## Conteúdo

Só os números dos rótulos mudam, em português e nas entradas do dicionário `EN`.

## Critérios de aceite

- [ ] CA1: a ordem das seções e a do menu são as descritas acima; os links do menu levam à seção certa.
- [ ] CA2: ao rolar a página toda, o item ativo do menu acompanha a seção visível, na ordem.
- [ ] CA3: numeração correta em PT e EN, sem texto em português na versão em inglês dessas seções.
- [ ] CA4: nenhum painel vizinho entre Atuação e Contato tem a mesma cor; textos e componentes legíveis nas cores trocadas.
- [ ] CA5: com os cartões abertos, atualizar a página estando em Experiência, Perfil de liderança ou Conteúdo mantém a posição; o vídeo que termina ou é passado durante a rolagem não faz a página pular.
- [ ] CA6: sem rolagem horizontal nem erro novo no console em 390px e 1440px; vídeo, cartões, painéis e volta de uma história (`/#impacto`) funcionam.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | Reordenação do que já existe |
| frontend | sim | `index.html` |
| backend | não | |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

Opinião do Gabriel no preview. Se publicar, comparar no Clarity a abertura de histórias antes e depois.

## Decisões e suposições

- "Trajetória" é a seção Experiência (`#experiencia`); "cases" é a seção de histórias (`#impacto`).
- Perfil de liderança continua logo depois da Experiência.
