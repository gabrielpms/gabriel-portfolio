/* Medição de uso: envia ao Clarity só nomes de evento, nunca texto ou dado pessoal.
   /assets/ tem cache de um ano: para mudar algo aqui, crie medicao-v3.js e troque a linha nas 16 páginas. */
(() => {
  const envia = nome => {
    try { if (typeof window.clarity === "function") window.clarity("event", nome); } catch (e) {}
  };
  const historia = location.pathname.startsWith("/cases/");
  const slug = a => a.pathname.replace(/^\/cases\/|\.html$/g, "");

  /* [seletor, nome do evento]; vale a primeira linha que combinar com o clique */
  const daInicial = [
    [".catcard", el => "categoria_" + (+el.dataset.cat + 1)],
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

  const fim = historia && document.getElementById("aprendizados");
  if (fim && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(itens => {
      if (!itens.some(i => i.isIntersecting)) return;
      io.disconnect();
      envia("historia_fim");
    });
    io.observe(fim);
  }
})();
