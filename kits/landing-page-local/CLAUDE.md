# CLAUDE.md — Sites e Landing Pages para Negócios Locais no Brasil

Use este guia sempre que criar ou editar páginas comerciais para clínicas, escritórios, comércios e prestadores de serviço locais.

## Contexto do cliente (preencher antes de codar)

- **Empresa:** `[Nome da Empresa]`
- **Cidade / Bairro atendido:** `[Cidade - UF]`
- **Serviço principal:** `[Serviço carro-chefe]`
- **WhatsApp comercial:** `[5511999999999]`
- **Conselho de classe (se houver):** `[CFM / CFO / OAB / CRP / Nenhum]` — consulte `regras/conselhos-cfm-oab-cfo.md`.

## Regras de copy e conversão (PT-BR)

1. **Escreva como gente de mercado, não como robô:** vá direto ao benefício real, ao serviço e à ação (agendar avaliação, pedir orçamento, chamar no WhatsApp).
2. **Proibido texto defensivo e clichê de IA:** nada de frases genéricas como "No mundo digital de hoje", "Descubra o poder de", "Transforme sua jornada" ou ressalvas que ninguém pediu perto do botão de contato.
3. **Fatos reais apenas:** nunca invente número de clientes, avaliações do Google, anos de experiência ou prêmios que não estejam no briefing do cliente.
4. **Rodapé limpo:** endereço real, horário de atendimento, razão social, CNPJ e registro profissional (quando aplicável) numa linha discreta.

## SEO local e performance

- `title` com serviço + cidade (até 60 caracteres) e `description` direta (140–155 caracteres).
- JSON-LD `LocalBusiness` (ou subtipo exato como `Dentist`, `MedicalClinic`, `LegalService`) com endereço, telefone e horário.
- Imagens em `.webp` ou `.avif` otimizadas, `next/image` com `priority` só na dobra inicial e zero layout shift (`CLS < 0.1`).
- Botão principal de WhatsApp com mensagem pré-preenchida citando o serviço da página e evento de conversão rastreável (`generate_lead` / `whatsapp_click`).

## Segurança de formulários

- Se o formulário salvar leads no Supabase, use apenas inserção validada via Route Handler ou policy `INSERT` restrita — jamais exponha leitura (`SELECT`) de leads para a role `anon`.
- Proteja envios públicos contra spam com Cloudflare Turnstile ou honeypot + rate limit no servidor.
