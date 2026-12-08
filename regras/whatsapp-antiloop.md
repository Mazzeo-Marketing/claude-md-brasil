# Checklist Anti-Loop e Estabilidade para WhatsApp

Regras mínimas para automações de atendimento no WhatsApp com n8n, Evolution API ou WhatsApp Business Cloud API.

## 1. Filtros obrigatórios na entrada do webhook

- Descarte qualquer evento com `fromMe === true` para o bot nunca responder a si mesmo.
- Descarte mensagens de grupo (`remoteJid` terminado em `@g.us`) e status (`status@broadcast`), exceto quando o fluxo for desenhado para grupo.
- Ignore eventos sem conteúdo útil (recibos de leitura, presença "digitando", reações vazias).

## 2. Idempotência e debounce

- Grave `SET whatsapp:msg:<message_id> 1 NX EX 86400` no Redis antes de executar qualquer ação. Webhooks reentregam o mesmo evento em caso de lentidão.
- Acumule mensagens consecutivas do mesmo contato por 6 a 10 segundos no Redis antes de chamar o modelo de IA.

## 3. Pausa automática para atendimento humano

- Ao detectar pedido de humano, atendente respondendo pelo Chatwoot ou tema sensível (reembolso, reclamação jurídica), grave `chatwoot:lock:<telefone>` com TTL (ex.: 4 horas) e interrompa respostas automáticas.

## Guias práticos

- [Automação de WhatsApp com n8n](https://blog.mazyos.com.br/n8n/whatsapp)
- [Debounce com Redis no atendimento](https://blog.mazyos.com.br/glossario/debounce-redis)
- [Chatwoot integrado ao WhatsApp](https://blog.mazyos.com.br/chatwoot)
