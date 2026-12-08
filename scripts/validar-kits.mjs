#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const CHECK_URLS = process.argv.includes("--check-urls");

const REQUIRED_FILES = [
  "LICENSE",
  "README.md",
  ".mcp.example.json",
  "kits/nextjs-supabase-asaas/CLAUDE.md",
  "kits/nextjs-supabase-asaas/AGENTS.md",
  "kits/landing-page-local/CLAUDE.md",
  "kits/automacao-whatsapp-n8n/CLAUDE.md",
  ".cursor/rules/supabase-rls-lgpd.mdc",
  ".cursor/rules/pagamentos-brasil-asaas.mdc",
  ".cursor/rules/copy-ptbr-natural.mdc",
  "regras/lgpd-rls.md",
  "regras/conselhos-cfm-oab-cfo.md",
  "regras/whatsapp-antiloop.md",
];

const SECRET_PATTERNS = [
  { name: "Anthropic API Key", regex: /sk-ant-[A-Za-z0-9_-]{20,}/ },
  { name: "OpenAI API Key", regex: /sk-(?:proj-)?[A-Za-z0-9]{20,}/ },
  { name: "GitHub Token", regex: /gh[pousr]_[A-Za-z0-9]{20,}/ },
  { name: "Asaas Live Key", regex: /\$aact_[A-Za-z0-9_=-]{20,}/ },
  { name: "Supabase Secret Key", regex: /sb_secret_[A-Za-z0-9_-]{16,}/ },
  { name: "JWT real", regex: /eyJhbGciOi[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}/ },
  { name: "IP privado hardcoded", regex: /\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3})\b/ },
];

const errors = [];

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === ".git" || entry === "node_modules") continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

for (const rel of REQUIRED_FILES) {
  try {
    const content = readFileSync(join(ROOT, rel), "utf8");
    if (content.trim().length < 80) {
      errors.push(`Arquivo curto demais ou vazio: ${rel}`);
    }
  } catch {
    errors.push(`Arquivo obrigatório ausente: ${rel}`);
  }
}

// Validate .mcp.example.json
try {
  const mcp = JSON.parse(readFileSync(join(ROOT, ".mcp.example.json"), "utf8"));
  if (!mcp.mcpServers || typeof mcp.mcpServers !== "object" || Object.keys(mcp.mcpServers).length === 0) {
    errors.push(".mcp.example.json precisa definir mcpServers não vazio");
  }
} catch (err) {
  errors.push(`.mcp.example.json inválido: ${err.message}`);
}

// Validate .cursor/rules/*.mdc frontmatter
const rulesDir = join(ROOT, ".cursor/rules");
for (const file of readdirSync(rulesDir).filter((f) => f.endsWith(".mdc"))) {
  const raw = readFileSync(join(rulesDir, file), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    errors.push(`.cursor/rules/${file} sem frontmatter YAML válido`);
    continue;
  }
  const fm = match[1];
  if (!/^description:\s*.+/m.test(fm)) {
    errors.push(`.cursor/rules/${file} sem campo description no frontmatter`);
  }
  if (!/^alwaysApply:\s*(true|false)/m.test(fm)) {
    errors.push(`.cursor/rules/${file} sem campo alwaysApply no frontmatter`);
  }
}

// Scan all files for leaked secrets and collect blog URLs
const blogUrls = new Set();
for (const file of walk(ROOT)) {
  const rel = relative(ROOT, file);
  if (rel.startsWith("scripts/validar-")) continue;
  const content = readFileSync(file, "utf8");

  for (const { name, regex } of SECRET_PATTERNS) {
    if (regex.test(content)) {
      errors.push(`Possível segredo (${name}) detectado em ${rel}`);
    }
  }

  for (const m of content.matchAll(/https:\/\/blog\.mazyos\.com\.br[^\s)"'`<>]*/g)) {
    blogUrls.add(m[0].replace(/[.,;:]+$/, ""));
  }
}

if (blogUrls.size === 0) {
  errors.push("Nenhum link canônico para blog.mazyos.com.br encontrado");
}

if (CHECK_URLS) {
  for (const url of [...blogUrls].sort()) {
    try {
      const res = await fetch(url, { method: "HEAD", redirect: "manual" });
      const status = res.status === 405 ? (await fetch(url, { redirect: "manual" })).status : res.status;
      if (status !== 200) {
        errors.push(`URL retornou HTTP ${status} (esperado 200): ${url}`);
      }
    } catch (err) {
      errors.push(`Falha ao validar URL ${url}: ${err.message}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Falhas na validação de claude-md-brasil:");
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}

console.log(
  `OK: ${REQUIRED_FILES.length} arquivos obrigatórios, regras .mdc, .mcp.example.json, 0 segredos vazados e ${blogUrls.size} links blog.mazyos.com.br${CHECK_URLS ? " (todos HTTP 200)" : ""}.`
);
