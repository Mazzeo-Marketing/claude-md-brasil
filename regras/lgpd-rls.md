# Regras Práticas de LGPD e RLS para Sistemas no Brasil

Referência enxuta para orientar agentes de código ao criar bancos de dados e APIs que tratam dados pessoais sob a Lei nº 13.709/2018 (LGPD).

## 1. Classificação rápida de dados

| Tipo de dado | Exemplos comuns | Regra técnica mínima |
| --- | --- | --- |
| Dado pessoal comum | Nome, e-mail, telefone, CPF, endereço | RLS por organização (`org_id`), sem leitura `anon`, mascarado em logs |
| Dado pessoal sensível (Art. 5º, II) | Prontuário clínico, exames, anamnese, CID, dados biométricos | Tabela dedicada, RBAC estrito (`dono`/`gestor`), bucket privado no Storage, trilha de acesso |
| Dado de criança/adolescente | Alunos menores, pacientes pediátricos | Consentimento registrado do responsável legal + retenção mínima |

## 2. Checklist antes de subir qualquer tabela nova

- [ ] A tabela tem `ENABLE ROW LEVEL SECURITY` e `FORCE ROW LEVEL SECURITY`?
- [ ] A role `anon` teve `SELECT`, `UPDATE` e `DELETE` revogados?
- [ ] Existe índice em `(org_id)` e nas colunas usadas pelas policies?
- [ ] As views usam `WITH (security_invoker = true)`?
- [ ] Existe mecanismo real para o titular solicitar exportação ou exclusão/anonimização dos dados?
- [ ] Logs de aplicação, Sentry e webhooks omitem CPF, e-mail completo e conteúdo de prontuário?

## 3. Leitura complementar

- Guia completo no blog: [RLS no Supabase e LGPD](https://blog.mazyos.com.br/supabase/rls)
- Kit SQL pronto com testes em PostgreSQL 16: `Mazzeo-Marketing/supabase-rls-kit-br`
