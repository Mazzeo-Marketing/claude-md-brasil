# AGENTS.md — Guia Operacional para Agentes (Codex, Antigravity, OpenCode e Claude Code)

Este arquivo descreve como agentes autônomos devem navegar, editar e validar este repositório sem introduzir regressões de segurança, cobrança ou interface.

## Arquitetura resumida

- **Frontend e BFF:** Next.js App Router + TypeScript strict + Tailwind CSS.
- **Banco e Auth:** Supabase PostgreSQL com Row Level Security (RLS) multi-tenant por `org_id`.
- **Cobrança Brasil:** Asaas REST API v3 (Pix dinâmico com QR Code + webhook assíncrono).
- **E-mail transacional:** Resend com templates React Email em PT-BR.

## Limites de atuação do agente

### Pode fazer direto
- Criar e editar componentes, Route Handlers, Server Actions, testes unitários e migrações SQL novas.
- Rodar `pnpm typecheck`, `pnpm lint`, `pnpm test` e `pnpm build`.

### Exige confirmação humana antes
- Alterar tabelas em produção com `DROP TABLE`, `DROP COLUMN` ou `TRUNCATE`.
- Trocar chaves de API, configurar webhook em conta Asaas de produção ou disparar mensagens em massa no WhatsApp/e-mail.
- Publicar tag de release ou mexer em DNS/Cloudflare.

## Checklist de encerramento de PR

1. Toda nova tabela em `supabase/migrations/` possui `ENABLE ROW LEVEL SECURITY`, índices nas colunas usadas pelas policies (`org_id`, `user_id`) e testes cobrindo isolamento entre tenants.
2. Nenhuma chave secreta (`ASAAS_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`) aparece em `src/app/` client components ou no diff do git.
3. Rotas de webhook respondem `200` rápido após persistência idempotente e rejeitam token inválido com `401`.
4. Copy de tela em PT-BR natural, sem jargão traduzido ao pé da letra e sem texto defensivo.
