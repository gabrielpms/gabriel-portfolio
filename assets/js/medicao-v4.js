/* Medição de uso: envia ao Clarity só nomes de evento, nunca texto ou dado pessoal.
   /assets/ tem cache de um ano: para mudar algo aqui, crie medicao-v5.js e troque a linha nas 16 páginas. */
(() => {
  const envia = nome => {
    try { if (typeof window.clarity === "function") window.clarity("event", nome); } catch (e) {}
  };
  const historia = location.pathname.startsWith("/cases/");
  const slug = a => a.pathname.replace(/^\/cases\/|\.html$/g, "");

  /* [seletor, nome do evento]; vale a primeira linha que combinar com o clique */
  const daInicial = [
    [".catcard", el => "categoria_" + (+el.dataset.cat + 1)],
    ["#dstB", () => "pouco_tempo_sim"],
    [".dstl a", el => "destaque_" + slug(el)], /* antes da regra geral: senão, contaria como cartao_ */
    ['a[href^="/cases/"]', el => "cartao_" + slug(el)],
    ["#tbtn", () => "depoimentos_aberto"],
    [".qafab", () => "perguntas_celular"],
    ["a.it", () => { /* a aba é "livros"; o evento é "conteudo_livro" */
      const aba = document.querySelector('.tabs [aria-selected="true"]');
      return aba && "conteudo_" + aba.dataset.t.replace(/s$/, "");
    }],
    ['#contato a[href*="linkedin.com"]', () => "contato_linkedin"],
    ['#experiencia a[href*="linkedin.com"]', () => "experiencia_linkedin"],
    ["#copy", () => "contato_email"]
  ];
  const daHistoria = [
    ["[data-shot]", () => "imagem_ampliada"],
    ['.cta a[href*="linkedin.com"]', () => "historia_linkedin"],
    [".cta #copy", () => "historia_email"],
    ["a.nextp", el => "proxima_" + slug(el)]
  ];
  /* a captura roda antes da troca, então aria-pressed ainda mostra o idioma anterior */
  const idioma = ['.lang button[aria-pressed="false"]', el => "idioma_" + (el.dataset.l || el.dataset.lang)];
  const regras = [...(historia ? daHistoria : daInicial), idioma];

  const aoClicar = e => {
    if (!(e.target instanceof Element)) return;
    for (const [seletor, nome] of regras) {
      const el = e.target.closest(seletor);
      if (!el) continue;
      /* auxclick: só o botão do meio, e só em link */
      if (e.type === "auxclick" && (e.button !== 1 || !el.matches("a"))) return;
      const evento = nome(el);
      if (evento) envia(evento);
      return;
    }
  };
  document.addEventListener("click", aoClicar, true);
  document.addEventListener("auxclick", aoClicar, true);

  const faixa = document.getElementById("destaque");
  if (faixa) new MutationObserver((_, mo) => {
    if (faixa.hidden) return;
    mo.disconnect();
    envia("pouco_tempo_visto");
  }).observe(faixa, { attributes: true, attributeFilter: ["hidden"] });

  const fim = historia && document.getElementById("aprendizados");
  if (fim && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(itens => {
      if (!itens.some(i => i.isIntersecting)) return;
      io.disconnect();
      envia("historia_fim");
    });
    io.observe(fim);
  }

  /* vídeo da página inicial: se foi visto e quanto dele tocou de verdade. Cada evento, uma vez por carregamento */
  const video = document.getElementById("hvv"), quadro = document.getElementById("hvq");
  if (!video || !quadro) return;
  const enviados = new Set();
  const umaVez = nome => {
    if (enviados.has(nome)) return;
    enviados.add(nome);
    envia(nome);
  };

  /* metade do quadro na tela por 1 segundo seguido, com a aba à vista */
  if ("IntersectionObserver" in window) {
    let naTela = false, espera = 0;
    const confere = () => {
      clearTimeout(espera);
      if (naTela && !document.hidden) espera = setTimeout(umaVez, 1000, "video_visto");
    };
    new IntersectionObserver(itens => {
      naTela = itens[itens.length - 1].intersectionRatio >= .5;
      confere();
    }, { threshold: .5 }).observe(quadro);
    document.addEventListener("visibilitychange", confere);
  }

  /* soma só os avanços entre um timeupdate e outro; salto de posição e troca de arquivo só movem o ponto de partida */
  let assistido = 0, ultimo = 0;
  const reposiciona = () => { ultimo = video.currentTime; };
  video.addEventListener("seeking", reposiciona);
  video.addEventListener("emptied", reposiciona);
  video.addEventListener("timeupdate", () => {
    if (!video.seeking) assistido += Math.max(0, video.currentTime - ultimo);
    reposiciona();
    if (assistido >= 10) umaVez("video_10s");
    for (const p of [25, 50, 75]) if (assistido >= video.duration * p / 100) umaVez("video_" + p);
  });
  const rever = document.getElementById("hvagain");
  if (rever) rever.addEventListener("click", () => { assistido = 0; reposiciona(); });
})();
