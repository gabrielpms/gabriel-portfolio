# Flutter · Cadastro e acesso: tela da biometria

**Pedido do Gabriel:** "Sobre a biometria use uma tela padrão da flutter com overlay e o componente nativo de biometria."

**Acréscimo do Gabriel, em 2026-12-29:** a nota do time da Flutter é 4,85, não 4,18.

## Problema e objetivo

O M.04 (acesso ao aplicativo por biometria) entrou só com texto, por falta de captura. Com a tela, ele mostra a ação como os movimentos vizinhos.

## Escopo

- Inclui: uma imagem nova e o M.04 em `cases/flutter-cadastro-acesso.html`, com a ampliação.
- Inclui também: trocar 4,18 por 4,85 (e 4.18 por 4.85 em inglês) em `cases/flutter.html` e `index.html`. Nenhuma imagem mostra a nota.
- Não inclui: outros textos e números, a abertura da página, o vídeo (recebe a mesma imagem em outra iniciativa).

## Comportamento

- **Imagem:** `assets/img/flutter-acesso-biometria.webp`, 1125x2504, cantos retos. Base: a tela já publicada `flutter-acesso-conta-encontrada.webp`, inalterada, coberta por overlay escuro. Por cima, no centro, o componente nativo do iOS para Face ID, já que a moldura das telas é de iPhone: quadrado translúcido de cantos arredondados, símbolo do Face ID e o nome "Face ID". Nenhum outro texto ou promessa.
- **M.04:** passa de `mvt text` para `mvt split`, com a tela em `.stage` e legenda, no padrão do M.02 e do M.03. O texto do movimento não muda.
- **Ampliação:** a biometria é a quinta imagem, depois da identidade; o contador vai a 5.

## Conteúdo

| Lugar | Português | Inglês |
| --- | --- | --- |
| Legenda do M.04 e da ampliação | Validação biométrica com o componente nativo do sistema sobre a tela do aplicativo. | Biometric validation with the system's native component over the app screen. |
| `alt` | Tela do aplicativo escurecida, com o componente do Face ID no centro | Dimmed app screen with the Face ID component in the center |
| Título na ampliação | Biometria | Biometrics |

## Critérios de aceite

- [ ] CA1: a imagem segue a descrição acima, com a tela de base reconhecível e o componente nítido e centralizado; até 100 KB.
- [ ] CA2: o M.04 mostra a tela com pelo menos 280px em 1440px e 240px em 390px, com fundo que alterna bem com o M.03 e o M.05.
- [ ] CA3: a ampliação abre a tela certa em todas as chamadas, conta até 5 e funciona por mouse, teclado e toque.
- [ ] CA4: textos novos, `alt` e rótulos em português e inglês; os demais textos e números iguais aos da `main`.
- [ ] CA5: sem corte, sobreposição ou rolagem horizontal em 1440, 768, 390 e 360px.
- [ ] CA6: sem erro novo no console; `index.html` e `cases/flutter.html` só mudam na nota.
- [ ] CA7: a nota aparece como 4,85 em português e 4.85 em inglês nos resultados de `cases/flutter.html`, na experiência e nas perguntas da `index.html`; não resta 4,18 nem 4.18 nas páginas.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | sim | Imagem e fundo do M.04 em `design.md` |
| frontend | sim | A página |
| backend | não | Não há dado nem integração |
| qa | sim | Parecer em `qa.md` |

## Como saber se funcionou

No Clarity: cliques na ampliação da biometria.

## Decisões e suposições

- Face ID, e não digital do Android, porque as outras telas da história são de iPhone.
- A imagem é uma composição, não uma captura do produto. O Gabriel definiu essa solução.
