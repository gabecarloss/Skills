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
  < /dev/null > .curadoria/sessao.jsonl

# A última linha é o resultado; o resto vira um registro das ferramentas usadas
tail -n 1 .curadoria/sessao.jsonl > .curadoria/resultado.json
node -e '
for (const l of require("fs").readFileSync(".curadoria/sessao.jsonl", "utf8").split("\n")) {
  if (!l) continue;
  for (const c of JSON.parse(l).message?.content ?? [])
    if (c.type === "tool_use") console.log(c.name, JSON.stringify(c.input));
}' > .curadoria/ferramentas.log

# Defesa final: se o token aparecer na saída, apaga e falha
if [ -n "${CLAUDE_CODE_OAUTH_TOKEN:-}" ] && grep -qF -- "$CLAUDE_CODE_OAUTH_TOKEN" .curadoria/sessao.jsonl; then
  rm -f .curadoria/resultado.json .curadoria/sessao.jsonl
  echo "::error::O token do Claude apareceu na saída. Nada foi publicado."
  exit 1
fi
echo "Avaliação salva em .curadoria/resultado.json"
