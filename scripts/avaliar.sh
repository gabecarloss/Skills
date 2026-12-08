#!/usr/bin/env bash
# Avaliação pelo Claude. Só lê .curadoria/ e devolve JSON em .curadoria/resultado.json.
# Não tem terminal, edição, escrita nem internet. Usado igual no Actions e no teste local.
set -euo pipefail
cd "$(dirname "$0")/.."

shopt -s nullglob
dossies=(.curadoria/dossies/*.md)
if [ ${#dossies[@]} -eq 0 ]; then
  echo "Nenhum dossiê para avaliar."
  exit 0
fi

prompt="$(cat .github/prompts/curadoria.md)
$(printf -- '- %s\n' "${dossies[@]}")"

status=0
claude -p "$prompt" \
  --model sonnet \
  --tools Read,Skill \
  --permission-mode dontAsk \
  --settings .github/curadoria/permissoes.json \
  --setting-sources project \
  --strict-mcp-config \
  --json-schema "$(cat .github/curadoria/schema.json)" \
  --output-format stream-json --verbose \
  --max-budget-usd "${MAX_BUDGET_USD:-3}" \
  --no-session-persistence \
  < /dev/null > .curadoria/sessao.jsonl || status=$?

# Defesa final, que roda mesmo se o claude falhar: se o token aparecer na saída, apaga e falha
if [ -n "${CLAUDE_CODE_OAUTH_TOKEN:-}" ] && grep -qF -- "$CLAUDE_CODE_OAUTH_TOKEN" .curadoria/sessao.jsonl; then
  rm -f .curadoria/resultado.json .curadoria/sessao.jsonl
  echo "::error::O token do Claude apareceu na saída. Nada foi publicado."
  exit 1
fi

# A última linha é o resultado; o resto vira um registro das ferramentas usadas
tail -n 1 .curadoria/sessao.jsonl > .curadoria/resultado.json
node -e '
const fs = require("fs");
for (const l of fs.readFileSync(".curadoria/sessao.jsonl", "utf8").split("\n")) {
  if (!l) continue;
  try {
    for (const c of JSON.parse(l).message?.content ?? [])
      if (c.type === "tool_use") console.log(c.name, JSON.stringify(c.input));
  } catch {}
}' > .curadoria/ferramentas.log || true

# Mostra o erro no log em vez de só sair com código 1
erro="$(node -e '
try { const r = JSON.parse(require("fs").readFileSync(".curadoria/resultado.json", "utf8"));
  if (r.is_error || r.subtype !== "success") console.log(String(r.result ?? r.subtype).slice(0, 500)); } catch { console.log("saída do claude ilegível") }')"
if [ "$status" -ne 0 ] || [ -n "$erro" ]; then
  echo "::error::A avaliação do Claude falhou: ${erro:-código $status}"
  exit 1
fi
echo "Avaliação salva em .curadoria/resultado.json"
