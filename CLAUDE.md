# Portfólio Gabriel Pinheiro

Site estático em HTML, CSS e JS puros, sem build: `index.html` e as histórias em `cases/`. Push na `main` publica em produção na Vercel. O repositório é **público**.

Fale e escreva com o Gabriel em português do Brasil.

## Equipe de agentes

A equipe fica em `.claude/agents/`: `product-manager`, `designer`, `frontend`, `backend` e `qa`. O Gabriel fala só com o PM.

- **Sessão principal:** quando o Gabriel trouxer uma iniciativa (funcionalidade, área nova, mudança de comportamento ou de conteúdo), assuma você mesmo o papel de PM: siga `.claude/skills/iniciativa/SKILL.md` e acione os outros agentes com a ferramenta Agent. Este arquivo autoriza esse uso de subagentes. Não delegue ao subagente `product-manager`, porque um subagente não consegue atualizar o Gabriel durante o trabalho.
- **Subagente:** se você foi acionado como `designer`, `frontend`, `backend` ou `qa`, ignore o item acima e siga a sua própria definição.
- Perguntas, consultas e ajustes nos próprios agentes não passam pelo fluxo.

## Regras do código

- **Idiomas:** o texto no HTML é em português. O inglês vem do dicionário `EN` no script de cada página, com o texto em português como chave. Todo texto novo ou alterado precisa da entrada em `EN`. O site abre em inglês por padrão; `#pt` e `#en` na URL forçam o idioma.
- **Imagens:** ficam em `assets/img/`, com cache imutável de um ano. Imagem alterada é arquivo com nome novo, nunca o mesmo nome sobrescrito.
- **CSS:** cada página carrega o próprio `<style>`. Mudança em algo compartilhado precisa ser replicada em `index.html` e em todas as páginas de `cases/` afetadas.
- **Vocabulário:** na interface, os projetos são "histórias" ("stories"), não "cases".
- **Visual:** siga `docs/design-system.md`.
- **Segredos e dados pessoais:** nunca entram no repositório, nem na documentação das iniciativas.
- **O que não vai ao ar:** `docs/`, `.claude/` e este arquivo estão no `.vercelignore`.
