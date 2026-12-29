# Design: tela da biometria (M.04)

## Imagem

- `assets/img/flutter-acesso-biometria.webp`, 1125x2504, cerca de 41 KB (limite: 100 KB), cantos retos.
- Base: `flutter-acesso-conta-encontrada.webp`, sem alteração, sob overlay preto a 50%.
- Componente do Face ID em pontos do iOS (1pt = 3px): 156x156pt, raio de 14pt, símbolo de 64pt, "Face ID" em 17pt semibold, no centro da tela. Material escuro do sistema, com desfoque do fundo, porque a tela de base é escura.
- Medidas e símbolo foram redesenhados de memória do padrão do iOS, sem arquivo oficial da Apple para conferir.

## M.04 na página

Sem CSS, token ou componente novo.

- Seção: `mvt split`, com `header`, `.stage.s-tint` e `.cap`, nesta ordem, como no M.02.
- Fundo: **`s-tint`**. A tela é quase preta: em `s-ink` a borda some, e `s-green` repete o M.05 logo abaixo. O M.03 também é claro, mas lá o fundo cobre a seção inteira; aqui cobre só o palco, e o papel separa os dois.
- Tela: 320px em 1440px e 282px em 390px, medidos na página com o M.04 montado.
- Botão de ampliar, foco (`--gd`), hover e `prefers-reduced-motion`: os que `.shot` já tem.
- `img` com `width="1125" height="2504" loading="lazy" decoding="async"`. `data-shot` segue a ordem: `4`.
- Legenda, `alt` e título, em português e inglês: tabela da `spec.md`.

## Para o vídeo

- `prototipo/componente-face-id.png`: 468x468 (3x), fundo transparente e material a 84% de opacidade. O desfoque não vai no PNG: aplicar no vídeo, atrás do componente (20pt).
- Posição na tela de 1125x2504: x 328, y 1018.
- `prototipo/biometria.html` é a composição (`?solo` só o componente, `?claro` a variante clara) e `prototipo/exportar.js` gera os PNGs.
