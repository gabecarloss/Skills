// Confere a avaliação do Claude, insere os cards aprovados no README, escreve o pr-body
// e atualiza o histórico. Não usa IA nem segredos.
// Uso: node scripts/publicar.mjs [--local]   (--local grava .curadoria/README.md e não mexe no README)
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';

const MAX_APROVADAS = 3;
const NOTA_MINIMA = 10; // só entra com nota máxima nos 5 critérios
// Selos: o Claude propõe, o script limita. ⭐ exige adoção ampla e algum tempo de vida.
const SELOS = { recomendada: '⭐ Recommended', util: '✅ Situational', pouco_avaliada: '🧪 Unproven' };
const ORDEM_SELO = ['⭐ Recommended', '✅ Situational', '🧪 Unproven'];
const LINHA_SELO = /^\*\*Rating:\*\* (⭐ Recommended|✅ Situational|🧪 Unproven) · \*\*Cost:\*\*/;
const FIM_SECAO = '\n[↑ Back to top](#contents)';
const ESTRELA_MIN_INSTALACOES = 50_000;
const ESTRELA_MIN_DIAS = 90;
const OUT = '.curadoria';
const LOCAL = process.argv.includes('--local');
const hoje = new Date().toISOString().slice(0, 10);

const ler = (p, padrao) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : padrao);
const cand = ler(`${OUT}/candidates.json`, null);
if (!cand) { console.error('Rode antes o scripts/descobrir.mjs'); process.exit(1); }
const res = ler(`${OUT}/resultado.json`, null);
const historico = ler(`${OUT}/historico.json`, {});
const resumoReadme = existsSync(`${OUT}/resumo-readme.md`) ? readFileSync(`${OUT}/resumo-readme.md`, 'utf8') : '';

const norm = s => s.replace(/\s+/g, ' ').trim();
let readme = readFileSync('README.md', 'utf8');

// Categorias = itens de "Detalhes por categoria" no Índice, ex.: "   - [🎨 Frontend](#frontend)"
const categorias = new Map([...readme.matchAll(/^   - \[(\S+) ([^\]]+)\]\(#[^)]+\)$/gm)].map(m => [m[2], m[1]]));
// Nome da skill no <summary><b>Nome</b>: ...</summary> do bloco
const nomeDoCard = card => card.match(/^<summary><b>([^<]+)<\/b>/m)?.[1].trim() ?? '';
const TOKEN = /sk-ant-[\w-]{10,}|\bgh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|[A-Za-z0-9+/]{80,}={0,2}/;

const aprovadas = [];
const rejeitadas = [];
const cardsInvalidos = []; // aprovadas cujo card falhou só no formato: não entram no histórico
const falhas = [];

if (cand.candidatos.length && (!res || res.is_error || !res.structured_output)) {
  falhas.push(`The Claude review failed (${res?.subtype ?? 'no result'}). Nothing was published.`);
}

for (const a of res?.structured_output?.candidatos ?? []) {
  const c = cand.candidatos.find(x => x.repo.toLowerCase() === a.repo.toLowerCase());
  if (!c) { falhas.push(`Claude returned a repository that was not a candidate: ${a.repo}`); continue; }
  const dossie = norm(readFileSync(`${OUT}/dossies/${c.repo.replace('/', '__')}.md`, 'utf8'));

  // Trecho que não existe no dossiê (ou no resumo do README, para "não duplica") zera a nota
  const avisos = [];
  for (const k of a.criterios) {
    const t = norm(k.trecho ?? '');
    const achou = t.length >= 10 && (dossie.includes(t) || (k.criterio === 'nao_duplica' && norm(resumoReadme).includes(t)));
    if (!achou && k.nota > 0) { avisos.push(`evidence for "${k.criterio}" not found in the dossier`); k.nota = 0; }
  }
  const notas = a.criterios.map(k => k.nota);
  const soma = notas.reduce((x, y) => x + y, 0);
  const base = { repo: c.repo, soma, notas, motivo: a.motivo, concorrente: a.concorrente, achados_medios: a.achados_medios, estrelas: c.estrelas };

  if (a.decisao !== 'aprovada') { rejeitadas.push(base); continue; }
  if (notas.includes(0) || soma < NOTA_MINIMA) {
    rejeitadas.push({ ...base, motivo: `below the bar (${soma}/10${notas.includes(0) ? ', with a zero' : ''})${avisos.length ? ': ' + avisos.join('; ') : ''}. ${a.motivo}` });
    continue;
  }
  const erro = validarCard(a.card, c.repo) ?? validarExtras(a) ?? (TOKEN.test(JSON.stringify(a)) ? 'contains something that looks like a token' : null);
  if (erro) { cardsInvalidos.push({ ...base, erro }); continue; }
  const nome = nomeDoCard(a.card);
  let selo = SELOS[a.selo] ? a.selo : 'pouco_avaliada';
  const dias = (Date.now() - Date.parse(c.criado)) / 864e5;
  if (selo === 'recomendada' && (c.instalacoes < ESTRELA_MIN_INSTALACOES || !(dias >= ESTRELA_MIN_DIAS))) selo = 'util';
  // A linha de selo do card passa a refletir o selo final
  const card = a.card.trim().split('\n').map(l => LINHA_SELO.test(l) ? l.replace(/(⭐ Recommended|✅ Situational|🧪 Unproven)/, SELOS[selo]) : l).join('\n');
  aprovadas.push({ ...base, card, nome, selo, categoria: a.categoria, para_que: a.para_que.trim(), custo: a.custo.trim() });
}

aprovadas.sort((x, y) => y.soma - x.soma || y.estrelas - x.estrelas);
const excedentes = aprovadas.splice(MAX_APROVADAS);

function validarExtras(a) {
  if (!categorias.has(a.categoria)) return `unknown category: ${a.categoria}`;
  for (const [campo, v] of [['para_que', a.para_que], ['custo', a.custo]])
    if (!v?.trim() || v.length > 90 || /[|\n<>]|https?:/.test(v)) return `"${campo}" is empty, too long or has forbidden characters`;
  const nome = nomeDoCard(a.card);
  if (readme.includes(`<summary><b>${nome}</b>`)) return `an entry named "${nome}" already exists`;
  return null;
}

// O card é um bloco <details> completo, no formato do README
function validarCard(card, repo) {
  if (!card || card.length > 6000) return 'empty or too long';
  const t = card.trim();
  const linhas = t.split('\n');
  if (linhas[0] !== '<details>' || linhas.at(-1) !== '</details>') return 'not a single <details> block';
  if (!/^<summary><b>[^<]{2,60}<\/b>: [^<]{3,80}<\/summary>$/.test(linhas[1])) return 'bad <summary> line';
  if (!linhas.some(l => LINHA_SELO.test(l))) return 'missing the "**Rating:** … · **Cost:**" line';
  for (const parte of ['**What it does:**', '**When to use:**', '**Install**'])
    if (!t.includes(parte)) return `missing "${parte}"`;
  const fora = t.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  if (/^#{1,6} /m.test(fora)) return 'contains a heading';
  // Só as tags do próprio bloco: nada de <img>, <a>, <script> etc.
  const tag = [...fora.matchAll(/<\/?([a-zA-Z][\w-]*)/g)].map(m => m[1].toLowerCase()).find(x => !['details', 'summary', 'b'].includes(x));
  if (tag) return `HTML tag not allowed: <${tag}>`;
  if ((fora.match(/<details>/g) ?? []).length !== 1) return 'nested <details>';
  const repoLinha = linhas.slice(0, -1).filter(l => l.trim()).at(-1);
  const m = repoLinha.match(/^\*\*Repository:\*\* \[[^\]]+\]\(https:\/\/github\.com\/([^)\s]+)\)/);
  if (!m || m[1].toLowerCase() !== repo.toLowerCase()) return `last line is not "**Repository:**" linking ${repo}`;
  const repoUrl = `https://github.com/${repo.toLowerCase()}`;
  for (const [url] of t.matchAll(/https?:\/\/[^\s)`'"<>]+/g)) {
    const u = url.toLowerCase().replace(/\.git$/, '');
    if (!(u === repoUrl || u.startsWith(repoUrl + '/') || u.startsWith('https://skills.sh/')))
      return `link not allowed: ${url}`;
  }
  return null;
}

// ---------- README: linha na tabela e bloco <details> na seção da categoria, na ordem dos selos ----------
const pesoSelo = texto => { const i = ORDEM_SELO.findIndex(r => texto.includes(r)); return i < 0 ? 9 : i; };
for (const a of aprovadas) {
  const ini = readme.indexOf(`\n## ${a.categoria}\n`);
  const fim = readme.indexOf(FIM_SECAO, ini);
  let secao = readme.slice(ini, fim);
  const peso = ORDEM_SELO.indexOf(SELOS[a.selo]);

  // Linha da tabela: antes da primeira linha com selo pior (ou no fim da tabela)
  const linha = `| [${a.nome}](https://github.com/${a.repo}) | ${a.para_que} | ${a.custo} | ${SELOS[a.selo]} |`;
  const linhas = secao.split('\n');
  const idxTabela = linhas.map((l, i) => (l.startsWith('| [') ? i : -1)).filter(i => i >= 0);
  if (idxTabela.length) {
    const pior = idxTabela.find(i => pesoSelo(linhas[i]) > peso);
    linhas.splice(pior ?? idxTabela.at(-1) + 1, 0, linha);
  } else {
    linhas.splice(2, 0, '| Skill | What it does | Cost | Rating |', '|---|---|---|---|', linha, '');
  }
  secao = linhas.join('\n');

  // Bloco <details>: antes do primeiro bloco com selo pior (ou no fim da seção)
  const blocos = [...secao.matchAll(/<details>[\s\S]*?<\/details>/g)];
  const alvo = blocos.find(b => pesoSelo(b[0].match(/\*\*Rating:\*\* ([^·]+)·/)?.[1] ?? '') > peso);
  if (alvo) secao = secao.slice(0, alvo.index) + a.card + '\n\n' + secao.slice(alvo.index);
  else secao = secao.replace(/\n*$/, '') + `\n\n${a.card}\n`;
  readme = readme.slice(0, ini) + secao + readme.slice(fim);
}
if (aprovadas.length) writeFileSync(LOCAL ? `${OUT}/README.md` : 'README.md', readme);

// ---------- Corpo do PR e resumo (em inglês, como o README) ----------
const L = [];
L.push(`## 🆕 Weekly skills (${hoje})`, '', 'Suggestions from the weekly curation bot, already rated and placed in their category. Merging this pull request adds them to the README.', '');
if (falhas.length) L.push('### ⚠️ Problems', ...falhas.map(f => `- ${f}`), '');
L.push(`### ✅ Approved (${aprovadas.length})`);
aprovadas.forEach(a => L.push(`- ${SELOS[a.selo]} · **[${a.repo}](https://github.com/${a.repo})** → ${a.categoria} (${a.soma}/10): ${a.motivo}` +
  (a.concorrente ? ` Overlaps with: ${a.concorrente}.` : '') + (a.achados_medios ? ` Medium findings: ${a.achados_medios}` : '')));
if (!aprovadas.length) L.push('- none');
if (excedentes.length) L.push('', `Also passed, held for next week (limit of ${MAX_APROVADAS}): ${excedentes.map(e => e.repo).join(', ')}`);
const radar = cand.radar ?? [];
if (radar.length) {
  L.push('', `### 👀 Worth a look (${radar.length})`,
    'Popular, but not on skills.sh, so there is no install count to confirm real use. The bot did not review or scan these repositories. Check them before adding any by hand.');
  radar.forEach(r => L.push(`- [${r.repo}](https://github.com/${r.repo}): ★${r.estrelas.toLocaleString('en-US')}, since ${r.criado}, ${r.marketplace ? "in Anthropic's official plugin marketplace" : 'GitHub topic'}. ${r.descricao ? `"${r.descricao}"` : ''}`));
}
if (cardsInvalidos.length) {
  L.push('', `### ⚠️ Approved, but the entry failed formatting checks (${cardsInvalidos.length})`, 'They will be reviewed again next week.');
  cardsInvalidos.forEach(c => L.push(`- ${c.repo} (${c.soma}/10): ${c.erro}`));
}
L.push('', `### ❌ Rejected in review (${rejeitadas.length})`);
rejeitadas.forEach(r => L.push(`- ${r.repo} (${r.soma}/10): ${r.motivo}`));
L.push('', `### ⛔ Blocked by the security scan (${cand.bloqueados.length})`);
cand.bloqueados.forEach(b => L.push(`- ${b.repo}: ${b.achados.slice(0, 3).map(a => `${a.o_que} in \`${a.arquivo}\``).join('; ')}`));
L.push('', `### 🔁 Possible copies (${cand.copias.length})`);
cand.copias.forEach(c => L.push(`- ${c.repo} → looks like a copy of ${c.de}`));
L.push('', `**Filtered by metrics:** ${cand.filtrados.length} · **Skipped (history):** ${cand.pulados.length} · **Queued for next weeks:** ${cand.excedentes.length}`);
if (res?.total_cost_usd != null) L.push('', `<sub>Review: ${res.num_turns} turns, US$ ${res.total_cost_usd.toFixed(2)} at API prices (counts as plan usage).</sub>`);
if (cand.erros?.length) L.push('', '<details><summary>Source errors</summary>', '', ...cand.erros.map(e => `- ${e}`), '', '</details>');
const corpo = L.join('\n') + '\n';
if (TOKEN.test(corpo)) { console.error('The PR body contains something that looks like a token. Nothing was published.'); process.exit(1); }
writeFileSync(`${OUT}/pr-body.md`, corpo);

// ---------- Histórico ----------
aprovadas.forEach(a => (historico[a.repo.toLowerCase()] = { decisao: 'aprovada', data: hoje, motivo: a.motivo }));
rejeitadas.forEach(r => (historico[r.repo.toLowerCase()] = { decisao: 'rejeitada', data: hoje, motivo: r.motivo }));
cand.bloqueados.forEach(b => (historico[b.repo.toLowerCase()] = { decisao: 'bloqueada', data: hoje, motivo: b.achados[0]?.o_que ?? '' }));
// O radar só conta como visto se for para um PR (sem aprovadas não há PR, e ele aparece de novo)
if (aprovadas.length) radar.forEach(r => (historico[r.repo.toLowerCase()] = { decisao: 'radar', data: hoje, motivo: 'listed in Worth a look' }));
if (!LOCAL) writeFileSync(`${OUT}/historico.json`, JSON.stringify(historico, null, 2) + '\n'); // teste local não grava

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, corpo);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `abrir_pr=${aprovadas.length > 0}\ndata=${hoje}\n`);
console.log(`${aprovadas.length} aprovadas, ${rejeitadas.length} rejeitadas, ${cand.bloqueados.length} bloqueadas.`);
if (falhas.length) { console.error(falhas.join('\n')); process.exit(1); }
