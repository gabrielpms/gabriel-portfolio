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
| `assets/video/impacto-v6-pt-720.mp4`, `assets/video/impacto-v6-en-720.mp4` | tablet e computador |
| `assets/video/impacto-v6-pt-540.mp4`, `assets/video/impacto-v6-en-540.mp4` | telas de até 760px |
| `assets/img/impacto-v6-poster-pt.webp`, `assets/img/impacto-v6-poster-en.webp` | pôster |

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

## Rodada 2: vídeo integrado ao fundo

**Retorno do Gabriel (2026-12-29):** "Eu queria o vídeo mais integrado ao plano de fundo."

Leitura adotada: o vídeo não deve parecer um player encaixado na página, e sim parte da própria seção.

- [x] CA12: sem moldura, borda, canto arredondado ou barra de controles separada; não se percebe onde o vídeo acaba e o fundo começa, em nenhuma cena.
- [x] CA13: o fundo da seção acompanha as cores da cena durante o vídeo e volta ao verde de hoje quando os cartões abrem, com transição suave.
- [x] CA14: título, texto da seção, textos do vídeo e controles continuam legíveis em todas as cenas; nada importante do vídeo some na fusão das bordas.
- [x] CA15: sem queda perceptível de fluidez no celular; o efeito para com o vídeo pausado ou fora da tela.
- [ ] CA1 a CA11 continuam valendo.


Desvios aceitos na rodada 2 (valem no lugar do que está acima):

- "Pular vídeo" e os outros controles ficam num grupo solto logo abaixo do vídeo. Enquanto o vídeo entra na tela, o grupo acompanha a borda de baixo da janela, para estar sempre à vista.
- O vídeo ocupa a largura do painel, então também começa quando ocupa 38% da altura da janela, mesmo sem chegar a 60% visível.
- O rótulo "04 · Impacto" fica mais claro durante o vídeo, por contraste.

## Rodada 3: cena da Flutter

**Pedido do Gabriel (2026-12-29):** contar a história da Flutter como uma série de ações no cadastro e no acesso, com números novos, no case e no vídeo. O case é outra iniciativa; aqui entra só o vídeo.

A cena passa a ter quatro momentos, com os mesmos termos da página:

| Momento | Português | Inglês |
| --- | --- | --- |
| Recuperação de senha: do e-mail para a validação facial | −83% nos chamados sobre recuperação de senha | −83% in password recovery tickets |
| Entrada única: verificação central leva cada pessoa ao fluxo certo | 17% de quem começava o cadastro já tinha conta | 17% of people starting sign-up already had an account |
| Cadastro e depósito em sequência previsível | 2min45s para 1min35s no fluxo; +24% na taxa de conclusão de novos cadastros; +13% na taxa de depósitos | 2m45s to 1m35s in the flow; +24% in new sign-up completion rate; +13% in deposit rate |
| Biometria no aplicativo | Login estendido por 7 dias | Login extended for 7 days |

- [x] CA16: os quatro momentos aparecem, com esses números; os antigos (+37% e +46%) somem de todo o vídeo.
- [x] CA17: cada frase ou número fica completo e legível por pelo menos 1,8 s, também no celular.
- [x] CA18: a marca da casa de apostas segue coberta e nenhum rosto real aparece na validação facial.
- [x] CA19: rótulo com a duração, trecho fixo da máscara e nome dos arquivos (`impacto-v6-*`) atualizados; 540p até 12 MB e 720p até 24 MB.

Pedidos do Gabriel no mesmo dia, somados à rodada 3:

- [x] CA20: a parte da biometria mostra uma tela da Flutter com escurecimento e o componente nativo do Face ID, a mesma da página do case.
- [x] CA21: a nota do time da Flutter no vídeo é 4,85 (4.85 em inglês), e não 4,18.
- [x] CA22: texto da seção mais curto e vídeo com mais espaço. Português: "O contexto de cada projeto, sem os mínimos detalhes. A história completa, a gente conversa num café." Inglês: "The context behind each project, without every detail. For the full story, let's grab a coffee."

## Rodada 4: cena do Banco BV

**Pedido do Gabriel (2026-12-29):** deixar o case do BV mais atrativo, "e a cena no vídeo". A página é outra iniciativa; aqui entra só o vídeo.

A cena, que mostrava um mapa parado por 4 s, passa a contar a história em três momentos:

| Momento | Português | Inglês |
| --- | --- | --- |
| O banco no escuro, com a concessionária entre ele e o cliente | Líder há mais de 12 anos. *Só a taxa como diferencial.* | Market leader for 12+ years. *With only the rate to stand out.* |
| O "%" se abre em módulos que orbitam o cliente | Da taxa de juros *ao ecossistema.* | From interest rates *to an ecosystem.* |
| Caminho de cinco marcos, um por ano | 5 anos de visão aprovada; orçamento aprovado acima do previsto; 2,5 meses da imersão à visão aprovada | 5-year vision approved; budget approved above plan; 2.5 months from immersion to approved vision |

- [x] CA23: os três momentos aparecem animados, com esses textos, iguais aos fatos da página do BV.
- [x] CA24: cada frase ou número fica completo e legível por pelo menos 1,8 s, também em 390 px, fora das faixas de fusão.
- [x] CA25: nenhum texto estratégico do cliente legível, nenhum rosto real, nenhum dado pessoal.
- [x] CA26: duração no rótulo, trecho fixo da máscara e tamanhos conferidos; 540p até 13 MB e 720p até 25 MB; som sem estalo.

Desvio aceito: as palavras "Banco", "Concessionária" e "Cliente" ("Bank", "Dealership", "Customer") aparecem no primeiro momento, para a cena funcionar sem som. Os marcos 1 a 5 são os anos da visão, sem entregas ligadas a eles, porque o roadmap real tem três horizontes.

## Rodada 5: atualizar a página

**Pedido do Gabriel (2026-12-29):** "quero quando atualize a página o vídeo volte a tocar".

Vale no lugar da regra do item 8 para quem já viu ou pulou.

- [ ] CA27: ao atualizar a página, o vídeo volta a abrir a seção e toca do início, mesmo para quem já viu, pulou ou tinha vindo de uma história.
- [ ] CA28: voltar de uma história continua abrindo direto nos cartões, também depois de uma atualização.
- [ ] CA29: movimento reduzido e economia de dados continuam indo direto aos cartões ao atualizar.
- [ ] CA30: ao atualizar, quem estava na seção vê o vídeo inteiro tocando, e quem já tinha passado dela fica no mesmo ponto da leitura, no celular e no computador.
