# CLAUDE.md — Stack SaaS Brasil (Next.js App Router + Supabase + Asaas)

Leia este arquivo inteiro antes de alterar qualquer código. Ele define a arquitetura, os limites de segurança e os padrões de entrega deste projeto.

## Mapa do repositório

- `src/app/` — Next.js App Router (Server Components por padrão; use `"use client"` apenas em componentes com estado ou evento de navegador).
- `src/lib/supabase/` — Clientes `server.ts` (cookies SSR) e `browser.ts` (chave pública `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).
- `src/lib/asaas/` — Integração REST com Asaas (Pix, Boleto e webhook de confirmação).
- `supabase/migrations/` — Migrações SQL versionadas em ordem cronológica.
- `regras/` — Regras detalhadas de LGPD, conselhos profissionais e copy.

## Comandos do projeto

```bash
pnpm dev          # ambiente local
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm test         # testes automatizados
pnpm build        # build de produção (rodar antes de abrir PR)
```

## Regras inegociáveis de segurança e banco (Supabase + LGPD)

1. **RLS ligado em 100% das tabelas do schema `public`:** nenhuma tabela nasce sem `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` e policies explícitas.
2. **Proibido `USING (true)` em dados de clientes, pedidos ou leads:** toda policy de leitura/escrita privada filtra por `(select auth.uid())` ou pertencimento à organização (`org_id`).
3. **Separação rígida de chaves:** `SUPABASE_SERVICE_ROLE_KEY` / `sb_secret_*` nunca entra em arquivo client nem em variável `NEXT_PUBLIC_*`. Fica apenas em Route Handlers, Server Actions ou workers de backend.
4. **Views com `security_invoker = true`:** toda view no schema `public` herda as permissões de quem consulta.
5. **Logs limpos sob a LGPD (Lei nº 13.709/2018):** nunca grave CPF, telefone completo, e-mail, token de sessão ou texto de prontuário em `console.log`, Sentry ou tabela de auditoria sem mascaramento.

## Pagamentos no Brasil (Asaas Pix e Boleto)

1. **Valores sempre em centavos inteiros (`amount_cents: number`):** nunca faça conta financeira em float. Formate com `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })` apenas na exibição.
2. **Webhook validado e idempotente:** toda rota `/api/webhooks/asaas` valida o header `asaas-access-token` com comparação em tempo constante e registra `event.id` numa tabela de idempotência antes de liberar acesso ou emitir recibo.
3. **Fuso horário explícito:** vencimentos de boleto, relatórios diários e agendamentos usam `America/Sao_Paulo` (UTC-3).

## Padrão de código e interface

- Textos de interface, mensagens de erro e notificações em português brasileiro direto e humano.
- Nunca altere migrações já aplicadas em produção; crie uma nova migração.
- Antes de encerrar uma tarefa, rode `pnpm typecheck`, `pnpm lint` e `pnpm build`, reportando qualquer falha real em vez de contornar com `any` ou `@ts-ignore`.
