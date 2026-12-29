# Vídeo na seção de histórias

**Pedido do Gabriel:** "Eu quero que o vídeo carregue quando o usuário chegue na parte dos cases e, depois de passar o vídeo ou o usuário pular, abra os cards igual temos hoje."

## Problema e objetivo

Hoje a seção "histórias reais" abre direto nos três cartões de categoria. O vídeo de impacto (108 s, aprovado pelo Gabriel em 2026-12-29) passa a ocupar esse lugar primeiro, e os cartões aparecem quando ele termina ou é pulado.

## Escopo

- Inclui: vídeo na seção `#impacto` de `index.html`, versões em português e inglês, controles, passagem para os cartões, botão para rever.
- Não inclui: versão vertical, corte curto, mudança nos cartões ou nas páginas de `cases/`.

## Comportamento

1. O vídeo fica entre o texto da seção e os cartões, com a largura do conteúdo, proporção 16:9 e o raio dos cartões. No celular, vai até as bordas do painel.
2. Nada do vídeo é baixado antes de a pessoa chegar perto da seção (cerca de uma altura de tela). Até lá, nem o pôster.
3. Quando pelo menos 60% do vídeo está visível, ele começa sozinho e sem som, porque os navegadores só permitem assim. Ao sair da tela, pausa. Ao voltar, continua, a não ser que a pessoa tenha pausado.
4. Enquanto o vídeo está ativo, os cartões ficam ocultos, inclusive para teclado e leitor de tela.
5. Controles sempre visíveis, no estilo do site e com 44px no mínimo: "Pular vídeo" (o primeiro na ordem de foco e o mais evidente), "Ativar som", pausar e tela cheia. Uma linha fina mostra o progresso. Na tela cheia do celular, tenta girar para a horizontal.
6. Ao terminar ou pular, o vídeo sai e os cartões entram no mesmo lugar, com a curva do site, exatamente como são hoje. Quem pulou por botão recebe o foco no primeiro cartão. A página não pula: o título da seção continua onde estava. Se estiver em tela cheia, sai dela antes.
7. Com os cartões abertos, um botão discreto "Rever vídeo" fica abaixo deles.
8. **Cartões direto, sem vídeo automático**, com o botão "Ver o vídeo" no lugar de "Rever vídeo":
   - quem já viu ou pulou nesta visita (`sessionStorage`);
   - quem volta de uma página de história;
   - `prefers-reduced-motion` ou economia de dados;
   - erro no arquivo, início bloqueado pelo navegador ou 8 segundos sem conseguir tocar;
   - JavaScript indisponível não piora o que existe hoje.
9. Trocar o idioma troca o arquivo do vídeo e continua do mesmo instante, com o mesmo estado de som.

## Conteúdo

| Português | Inglês |
| --- | --- |
| Pular vídeo | Skip video |
| Ativar som / Desativar som | Turn on sound / Mute |
| Pausar / Reproduzir | Pause / Play |
| Tela cheia / Sair da tela cheia | Full screen / Exit full screen |
| Ver o vídeo / Rever vídeo | Watch the video / Watch again |
| Vídeo: resultados dos projetos em 1 minuto e 48 segundos | Video: project results in 1 minute and 48 seconds |

Arquivos, com nomes definitivos por causa do cache de um ano:

| Arquivo | Uso |
| --- | --- |
| `assets/video/impacto-v5-pt-720.mp4`, `assets/video/impacto-v5-en-720.mp4` | tablet e computador |
| `assets/video/impacto-v5-pt-540.mp4`, `assets/video/impacto-v5-en-540.mp4` | telas de até 760px |
| `assets/img/impacto-v5-poster-pt.webp`, `assets/img/impacto-v5-poster-en.webp` | pôster |

## Critérios de aceite

- [x] CA1: ao abrir a página no topo, nenhum arquivo do vídeo é pedido à rede; ao chegar perto da seção, só um arquivo, o do idioma e tamanho certos.
- [x] CA2: o vídeo começa sozinho e mudo com 60% visível, pausa fora da tela e respeita a pausa da pessoa.
- [x] CA3: ao terminar e ao pular, os cartões aparecem iguais aos de hoje (mesmo HTML, tamanho e abertura das categorias), sem salto da página.
- [x] CA4: cada situação do item 8 leva direto aos cartões, com "Ver o vídeo" funcionando.
- [x] CA5: teclado: "Pular vídeo" é o primeiro foco; os cartões ocultos não recebem foco; foco visível; estados com `aria-pressed` ou rótulo que muda.
- [x] CA6: troca de idioma durante o vídeo mantém o instante e o som; todos os textos têm par em `EN`.
- [x] CA7: sem rolagem horizontal e sem controle cortado em 360, 390, 768, 1440 e 1920px, e com o celular na horizontal.
- [x] CA8: som, pausa e tela cheia funcionam; ao sair da tela cheia, o estado é coerente.
- [x] CA9: nenhuma regressão nas outras seções, no menu, na abertura das categorias e nos cartões; sem erro no console.
- [x] CA10: arquivos de 720p até 22 MB e de 540p até 11 MB, com faststart, tocando com som nos dois idiomas; os textos do vídeo em inglês sem corte.
- [x] CA11: eventos no Clarity com `ctrack`: `video_inicio`, `video_pulou`, `video_fim`, `video_som`, `video_rever`.

## Quem participa

| Agente | Participa | Entrega |
| --- | --- | --- |
| designer | não: controles reaproveitam `.btn`, pílulas e foco do site | |
| frontend | sim | Seção em `index.html` |
| backend | não: `/assets/` já tem o cache certo em `vercel.json` | |
| qa | sim | Parecer em `qa.md`, incluindo o vídeo final nos dois idiomas |

## Como saber se funcionou

No Clarity: quantas pessoas pulam e em que ponto, quantas chegam ao fim e se o clique nas categorias cai ou sobe em relação às semanas anteriores.

## Decisões e suposições

- Entra a versão inteira, de 108 s. O corte curto foi oferecido e o Gabriel não respondeu; o botão de pular fica bem visível por isso.
- A marca da casa de apostas segue coberta nas telas do vídeo.
- O site abre em inglês por padrão, então o vídeo em inglês é exportado agora. Os textos dentro das telas dos produtos continuam em português.
- Em janelas baixas, o vídeo fica mais estreito que o conteúdo, para caber inteiro com os controles.
- "Pular vídeo" fica sobre o canto superior direito do vídeo, e não na barra, para aparecer assim que o vídeo começa. Os outros controles ficam na barra abaixo.
- Ao pular, o Clarity recebe também a etiqueta `video_pulou_em`, com a faixa do vídeo (`0-25`, `25-50`, `50-75` ou `75-100`).
