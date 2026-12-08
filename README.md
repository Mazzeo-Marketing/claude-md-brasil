# CLAUDE.md Brasil

Coleção pronta e testada de arquivos `CLAUDE.md`, `AGENTS.md`, `.cursor/rules/*.mdc` e regras modulares em português brasileiro para projetos reais com IA no Brasil.

Em vez de repetir em toda conversa que o banco precisa de RLS, que Pix no Asaas exige webhook idempotente ou que site de clínica segue norma do CFM, você coloca essas regras na raiz do repositório e o Claude Code, Cursor, Codex ou Antigravity já começam alinhados desde o primeiro segundo.

## Como a memória de projeto funciona

```mermaid
flowchart TD
  A["Sessão nova no agente"] --> B["CLAUDE.md / AGENTS.md (sempre carregado)"]
  B --> C[".cursor/rules/*.mdc (carregado por pasta/extensão)"]
  B --> D["regras/*.md (consultado sob demanda)"]
  B --> E[".mcp.json (ferramentas externas via env)"]
```

## O que tem neste repositório

| Caminho | Para quem serve | Ferramentas compatíveis |
| --- | --- | --- |
| [`kits/nextjs-supabase-asaas/CLAUDE.md`](kits/nextjs-supabase-asaas/CLAUDE.md) | SaaS e sistemas web com Next.js App Router, Supabase RLS e Asaas Pix/Boleto | Claude Code, Antigravity |
| [`kits/nextjs-supabase-asaas/AGENTS.md`](kits/nextjs-supabase-asaas/AGENTS.md) | Guia operacional com limites de autonomia e checklist de PR | Codex, Antigravity, OpenCode, Claude Code |
| [`kits/landing-page-local/CLAUDE.md`](kits/landing-page-local/CLAUDE.md) | Sites e landing pages para clínicas, escritórios e negócios locais | Claude Code, Cursor, Codex |
| [`kits/automacao-whatsapp-n8n/CLAUDE.md`](kits/automacao-whatsapp-n8n/CLAUDE.md) | Fluxos de WhatsApp com n8n, Evolution API/Cloud API, Redis e Chatwoot | Claude Code, Cursor, Codex |
| [`.cursor/rules/supabase-rls-lgpd.mdc`](.cursor/rules/supabase-rls-lgpd.mdc) | Trava automática de RLS e LGPD ao editar SQL ou cliente Supabase | Cursor |
| [`.cursor/rules/pagamentos-brasil-asaas.mdc`](.cursor/rules/pagamentos-brasil-asaas.mdc) | Centavos inteiros, token de webhook e idempotência Asaas | Cursor |
| [`.cursor/rules/copy-ptbr-natural.mdc`](.cursor/rules/copy-ptbr-natural.mdc) | Copy PT-BR direta, sem clichê de IA e formatação brasileira | Cursor |
| [`regras/lgpd-rls.md`](regras/lgpd-rls.md) | Classificação prática de dados pessoais e checklist LGPD | Qualquer agente |
| [`regras/conselhos-cfm-oab-cfo.md`](regras/conselhos-cfm-oab-cfo.md) | Limites práticos de publicidade para medicina, odontologia e advocacia | Qualquer agente |
| [`regras/whatsapp-antiloop.md`](regras/whatsapp-antiloop.md) | Filtros `fromMe`, debounce Redis e trava de transbordo humano | Qualquer agente |
| [`.mcp.example.json`](.mcp.example.json) | Modelo sanitizado de `.mcp.json` usando variáveis de ambiente | Claude Code, Cursor |

## Como usar em 2 minutos

1. Escolha o kit que bate com o seu projeto dentro de `kits/`.
2. Copie o `CLAUDE.md` (e o `AGENTS.md`, se usar Codex/Antigravity) para a raiz do seu repositório.
3. Copie a pasta `regras/` e, se usar Cursor, copie `.cursor/rules/` também.
4. Ajuste o mapa de pastas e os comandos (`pnpm`, `npm` ou `bun`) para refletir o seu projeto real.

```bash
cp kits/nextjs-supabase-asaas/CLAUDE.md /caminho/do/seu-projeto/CLAUDE.md
cp kits/nextjs-supabase-asaas/AGENTS.md /caminho/do/seu-projeto/AGENTS.md
cp -r regras /caminho/do/seu-projeto/regras
```

## Validação automática

O repositório inclui um validador em Node.js puro (sem dependências externas) que verifica estrutura, frontmatter `.mdc`, sintaxe JSON e ausência de segredos vazados:

```bash
node scripts/validar-kits.mjs
# Para conferir também todos os links externos ao vivo (HTTP 200):
node scripts/validar-kits.mjs --check-urls
```

## Guias completos em português

- [CLAUDE.md e memória no Claude Code](https://blog.mazyos.com.br/claude-code/memoria)
- [Guia prático de Claude Code](https://blog.mazyos.com.br/claude-code)
- [Permissões e segurança no Claude Code](https://blog.mazyos.com.br/claude-code/permissoes)
- [Cursor ou Claude Code: quando usar cada um](https://blog.mazyos.com.br/cursor-ou-claude-code)
- [RLS no Supabase e LGPD na prática](https://blog.mazyos.com.br/supabase/rls)
- [Integração Next.js + Supabase + Asaas](https://blog.mazyos.com.br/integracoes/nextjs-supabase-asaas)
- [O que é MCP (Model Context Protocol)](https://blog.mazyos.com.br/mcp)
- [Modelos prontos e kits gratuitos no Blog MazyOS](https://blog.mazyos.com.br/modelos-prontos)

## Outros repositórios desta série

- [`n8n-whatsapp-templates-br`](https://github.com/Mazzeo-Marketing/n8n-whatsapp-templates-br) — workflows JSON prontos de n8n para WhatsApp, Pix Asaas e Chatwoot
- [`supabase-rls-kit-br`](https://github.com/Mazzeo-Marketing/supabase-rls-kit-br) — políticas multi-tenant RLS, auditoria SQL e testes reais em PostgreSQL 16
- [`awesome-mcp-ptbr`](https://github.com/Mazzeo-Marketing/awesome-mcp-ptbr) — catálogo curado em PT-BR de servidores MCP testados

## Licença

MIT — use livremente em projetos pessoais, de clientes ou da sua empresa. Consulte [`LICENSE`](LICENSE).
