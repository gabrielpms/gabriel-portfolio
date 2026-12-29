# Flutter · Cadastro e acesso: ações e resultados atualizados

**Pedido do Gabriel:** atualizar a história da Flutter com a série de ações que melhorou cadastro e acesso (recuperação de senha, one way login, cadastro e depósito, acesso por biometria) e os resultados de cada uma. O vídeo de impacto também muda, em outra iniciativa.

## Problema e objetivo

A história mostra resultados sem ligá-los às ações e traz números diferentes dos que o Gabriel informou agora. O objetivo é que cada movimento conte o problema, a solução e o resultado, e que a biometria entre na história.

## Escopo

- Inclui: `cases/flutter-cadastro-acesso.html` e o cartão "Flutter · Cadastro e acesso" em `index.html`.
- Não inclui: `cases/flutter.html` (gestão do time), o vídeo, imagens novas, CSS novo.

## Comportamento

Nada muda na estrutura, na navegação ou na ampliação. O capítulo 04 passa de quatro para cinco movimentos. O novo (biometria) usa o tratamento só de texto que já existe (`mvt text`), porque não há captura dessa tela e não inventamos uma.

## Conteúdo

Textos exatos. Onde a tabela não fala, o texto atual fica.

| Lugar | Português | Inglês |
| --- | --- | --- |
| Cap. 01, primeiro dado (troca "2 · times atuando...") | **17%** / dos usuários que entravam no cadastro já tinham uma conta | of users who entered the sign-up flow already had an account |
| Cap. 04, título | cinco movimentos, | five moves, |
| M.01, título | One way login: uma verificação central | One way login: a single central check |
| M.01, texto | 17% dos usuários que entravam no fluxo de cadastro já tinham uma conta. Criamos uma verificação central: a partir do CPF, a plataforma identifica quem já tem conta e direciona cada pessoa para o fluxo correto, entrar com a senha ou com a conta Google, ou seguir para o cadastro. | 17% of users who entered the sign-up flow already had an account. We created a central check: based on the CPF (tax ID), the platform identifies who already has an account and routes each person to the right flow, signing in with a password or Google account, or continuing to sign-up. |
| M.02, título | Cadastro e depósito em sequência | Sign-up and deposit in sequence |
| M.02, texto, 1º parágrafo | Melhoramos a comunicação nas telas, simplificamos o depósito e transformamos o processo em algo mais sequencial e previsível. No primeiro depósito, a regra de pagar o PIX com uma conta no mesmo CPF aparece antes do pagamento, e não depois. | We improved the communication on the screens, simplified the deposit and made the process more sequential and predictable. For the first deposit, the rule that the PIX payment must come from an account under the same CPF now appears before payment, not after. |
| M.02, texto, 2º parágrafo | A taxa de conclusão de novos cadastros subiu 24%, a taxa de depósitos subiu 13% e o tempo no fluxo caiu de 2min45s para 1min35s. | The completion rate for new sign-ups rose 24%, the deposit rate rose 13%, and time in the flow dropped from 2m45s to 1m35s. |
| M.03, texto, 1º parágrafo | A validação por e-mail deu lugar à validação facial, dentro da plataforma e seguindo os protocolos de segurança, com orientações claras para o reconhecimento. | Email validation gave way to facial validation, inside the platform and following security protocols, with clear guidance for recognition. |
| M.03, texto, 2º parágrafo | Os chamados de atendimento sobre recuperação de senha caíram 83%. | Support tickets about password recovery fell 83%. |
| M.04 (novo), título | Acesso ao aplicativo por biometria | App access with biometrics |
| M.04 (novo), texto | A validação biométrica passou a dar acesso ao aplicativo. Ela estende as credenciais de login por 7 dias e mantém protegido o acesso à conta. | Biometric validation now gives access to the app. It extends login credentials for 7 days and keeps account access secure. |
| M.05 | "Métricas desde o desenho", antes M.04, sem mudança de texto | igual |
| Cap. 06, principal | **−83%** / nos chamados sobre recuperação de senha. | in password recovery tickets. |
| Cap. 06, Cadastros | **+24%** / na taxa de conclusão de novos cadastros | in the completion rate for new sign-ups |
| Cap. 06, Depósitos | **+13%** / na taxa de depósitos | in the deposit rate |
| Cap. 06, Tempo | **1min35s** / no fluxo de cadastro, antes eram 2min45s | in the sign-up flow, down from 2m45s |
| Cap. 06, Recuperação | +37% na taxa de recuperação de senha, sem mudança | igual |
| Cartão na `index.html` (`kl`) | nos chamados sobre recuperação de senha, com mais cadastros concluídos e mais depósitos. | in password recovery tickets, with more completed sign-ups and more deposits. |

"1min35s" aparece como "1m35s" em inglês. Ordem do cap. 06: principal, Cadastros, Depósitos, Tempo, Recuperação. Entradas de `EN` que ficarem sem uso nas duas páginas saem.

## Critérios de aceite

- [ ] CA1: todos os textos da tabela aparecem exatamente assim, em português e em inglês, na página. O `kl` do cartão está gravado nos dois idiomas; hoje o site não exibe esse campo em nenhum cartão.
- [ ] CA2: não resta nenhum dos números antigos (+46%, +37% em cadastros, −1min20s) nem "chamados de atendimento" sem o complemento sobre senha, na página e no cartão, nos dois idiomas.
- [ ] CA3: cinco movimentos numerados de M.01 a M.05, todos visíveis; as telas e a ampliação seguem como antes.
- [ ] CA4: em inglês, nenhum texto de interface fica em português.
- [ ] CA5: sem conteúdo cortado, sobreposto ou rolagem horizontal em 1440, 768, 390 e 360px, nos dois idiomas; "1min35s" cabe no bloco.
- [ ] CA6: índice, progresso, idioma e próxima história funcionam; sem erro novo no console.
- [ ] CA7: a mudança em `index.html` se limita ao texto do cartão e à entrada de `EN`.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não | Só conteúdo, em componentes que já existem |
| frontend | sim | As duas páginas |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: profundidade de rolagem na página e cliques no cartão, antes e depois.

## Decisões e suposições

- "Validação facila" foi lida como "validação facial", o que a tela publicada confirma.
- Os números novos substituem os antigos do mesmo indicador: +37% em cadastros vira +24%, +46% em depósitos vira +13% e −1min20s vira 2min45s para 1min35s, que dá 1min10s.
- "+37% na taxa de recuperação de senha" não foi citado nem contrariado. Fica até o Gabriel confirmar.
- O texto não diz que o one way login zerou as contas duplicadas: não há número para isso.
- O cartão da página inicial mostra só "−83%", sem o complemento, como todos os outros. Exibir o complemento mudaria os 15 cartões e fica como sugestão.
