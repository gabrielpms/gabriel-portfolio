# Portfólio Gabriel Pinheiro

Site estático: `index.html` (portfólio) e `cases/` (13 páginas de case).

## Publicar na Vercel

No Terminal, dentro desta pasta:

    npx vercel --prod

Na primeira vez, a Vercel pede login (abre o navegador) e algumas perguntas.
Pode aceitar os padrões (Enter). Nas próximas atualizações, basta rodar o mesmo comando.

## Equipe de agentes

Cinco agentes do Claude Code cuidam da evolução do site. Você fala com o PM e ele aciona os demais.

| Agente | Papel |
| --- | --- |
| `product-manager` | Especifica, aciona e acompanha a equipe, atualiza o andamento e sugere novas implementações |
| `designer` | Prototipa áreas novas seguindo a spec e o [design system](docs/design-system.md) |
| `frontend` | Implementa a interface |
| `backend` | Implementa funções, dados e integrações, quando a iniciativa precisa |
| `qa` | Testa e aprova ou reprova toda implementação |

Para começar, descreva a iniciativa em uma sessão do Claude Code neste repositório ou use `/iniciativa` seguido do pedido. No terminal, `claude --agent product-manager` abre uma conversa direta com o PM.

A documentação de cada iniciativa fica em `docs/iniciativas/` e as sugestões em `docs/produto/sugestoes.md`. O merge na `main` publica o site e depende do ok do Gabriel.
