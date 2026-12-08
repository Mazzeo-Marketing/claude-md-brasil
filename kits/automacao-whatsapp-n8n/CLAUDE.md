# CLAUDE.md — Automações de WhatsApp com IA (n8n + Evolution API / Cloud API + Chatwoot)

Este arquivo define as travas obrigatórias para qualquer fluxo de atendimento, triagem ou cobrança no WhatsApp.

## Arquitetura esperada

- **Canal de entrada:** Evolution API v2 (WhatsApp Web) ou Meta WhatsApp Business Cloud API.
- **Orquestração:** n8n self-hosted com Redis para debounce e trava de estado.
- **Atendimento humano:** Chatwoot como caixa de entrada compartilhada.
- **Cobrança e agenda:** Asaas (Pix) e Cal.com / Google Calendar.

## Travas anti-loop e anti-bloqueio (obrigatórias)

1. **Ignorar mensagens próprias e grupos:** o primeiro filtro após o webhook descarta `key.fromMe === true` e qualquer JID terminado em `@g.us` (salvo fluxos feitos especificamente para grupo).
2. **Idempotência por `message_id`:** toda mensagem recebida passa por `SET whatsapp:msg:<id> 1 NX EX 86400` no Redis antes de chamar LLM, criar cobrança ou disparar API externa. Se a chave já existir, encerrar com sucesso silencioso.
3. **Debounce de mensagens quebradas:** cliente brasileiro manda cinco áudios e três frases seguidas. Acumule no Redis por 6–10 segundos antes de acionar o agente de IA para responder uma vez só.
4. **Trava de transbordo humano:** quando um atendente assume a conversa no Chatwoot (ou o bot detecta pedido de humano/reclamação), grave `chatwoot:lock:<telefone>` no Redis e pause o bot automaticamente.
5. **Janela de 24 horas na Cloud API:** fora da janela de 24h desde a última mensagem do cliente, a Meta só aceita template aprovado (`UTILITY` / `MARKETING`). Nunca dispare texto livre fora da janela.

## Privacidade e operação

- Variáveis sensíveis ficam apenas em credenciais do n8n ou `.env` fora do Git — nunca coladas dentro do JSON exportado do workflow.
- Áudios transcritos via Groq Whisper (`whisper-large-v3-turbo`) respeitam limite de tamanho/duração para evitar estouro de memória e timeout.
- Sempre registre `correlation_id` ou `message_id` nos erros para facilitar o diagnóstico sem expor o conteúdo da conversa em logs públicos.
