// Confere a avaliação do Claude, insere os cards aprovados no README, escreve o pr-body
// e atualiza o histórico. Não usa IA nem segredos.
// Uso: node scripts/publicar.mjs [--local]   (--local grava .bot/README.md e não mexe no README)
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { categorias, secao, arquivoDossie, textoSimples, SELOS, ORDEM_SELO, SELO_RE, LINHA_SELO, validarCard } from './readme.mjs';

const MAX_APROVADAS = 3;
const NOTA_MINIMA = 10; // só entra com nota máxima nos 5 critérios
// ⭐ exige adoção ampla e algum tempo de vida
const ESTRELA_MIN_INSTALACOES = 50_000;
const ESTRELA_MIN_DIAS = 90;
const OUT = '.bot';
const LOCAL = process.argv.includes('--local');
const hoje = new Date().toISOString().slice(0, 10);

const ler = (p, padrao) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : padrao);
const cand = ler(`${OUT}/candidates.json`, null);
if (!cand) { console.error('Rode antes o scripts/descobrir.mjs'); process.exit(1); }
const res = ler(`${OUT}/resultado.json`, null);
const historico = ler(`${OUT}/historico.json`, {});
const norm = s => s.replace(/\s+/g, ' ').trim();
const resumoReadme = existsSync(`${OUT}/resumo-readme.md`) ? norm(readFileSync(`${OUT}/resumo-readme.md`, 'utf8')) : '';
let readme = readFileSync('README.md', 'utf8');

// Nome da skill no <summary><b>Nome</b>: ...</summary> do bloco
const nomeDoCard = card => card.match(/^<summary><b>([^<]+)<\/b>/m)?.[1].trim() ?? '';
const TOKEN = /sk-ant-[\w-]{10,}|\bgh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|[A-Za-z0-9+/]{80,}={0,2}/;

const aprovadas = [];
const rejeitadas = [];
const cardsInvalidos = []; // aprovadas cujo card falhou só no formato: não entram no histórico
const falhas = [];
const vistos = new Set(); // repos já respondidos: uma resposta repetida do Claude é ignorada

if (cand.candidatos.length && (!res || res.is_error || !res.structured_output)) {
  falhas.push(`The Claude review failed (${res?.subtype ?? 'no result'}). Nothing was published.`);
}

for (const a of res?.structured_output?.candidatos ?? []) {
  const c = cand.candidatos.find(x => x.repo.toLowerCase() === a.repo.toLowerCase());
  if (!c) { falhas.push(`Claude returned a repository that was not a candidate: ${a.repo}`); continue; }
  if (vistos.has(c.repo)) continue;
  vistos.add(c.repo);
  const dossie = norm(readFileSync(`${OUT}/dossies/${arquivoDossie(c.repo)}`, 'utf8'));

  // Trecho que não existe no dossiê (ou no resumo do README, para "não duplica") zera a nota
  const avisos = [];
  if (new Set(a.criterios.map(k => k.criterio)).size < 5) {
    avisos.push('the review repeated a criterion instead of scoring all five');
    a.criterios.forEach(k => (k.nota = 0));
  }
  for (const k of a.criterios) {
    const t = norm(k.trecho ?? '');
    const achou = t.length >= 10 && (dossie.includes(t) || (k.criterio === 'nao_duplica' && resumoReadme.includes(t)));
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
  const card = a.card.trim().split('\n').map(l => LINHA_SELO.test(l) ? l.replace(SELO_RE, SELOS[selo]) : l).join('\n');
  aprovadas.push({ ...base, card, nome, selo, categoria: a.categoria, para_que: a.para_que.trim(), custo: a.custo.trim() });
}

aprovadas.sort((x, y) => y.soma - x.soma || y.estrelas - x.estrelas);
const excedentes = aprovadas.splice(MAX_APROVADAS);

function validarExtras(a) {
  if (!categorias(readme).has(a.categoria)) return `unknown category: ${a.categoria}`;
  for (const [campo, v] of [['para_que', a.para_que], ['custo', a.custo]])
    if (!v?.trim() || v.length > 90 || /[|\n<>]|https?:/.test(v)) return `"${campo}" is empty, too long or has forbidden characters`;
  const nome = nomeDoCard(a.card);
  if (readme.includes(`<summary><b>${nome}</b>`) || aprovadas.some(x => x.nome === nome)) return `an entry named "${nome}" already exists`;
  return null;
}

// ---------- README: linha na tabela e bloco <details> na seção da categoria, na ordem dos selos ----------
const pesoSelo = texto => { const i = ORDEM_SELO.findIndex(r => texto.includes(r)); return i < 0 ? 9 : i; };
for (const a of aprovadas) {
  let { ini, fim, texto } = secao(readme, a.categoria);
  const peso = ORDEM_SELO.indexOf(SELOS[a.selo]);

  // Linha da tabela: antes da primeira linha com selo pior (ou no fim da tabela)
  const linha = `| [${a.nome}](https://github.com/${a.repo}) | ${a.para_que} | ${a.custo} | ${SELOS[a.selo]} |`;
  const linhas = texto.split('\n');
  const idxTabela = linhas.map((l, i) => (l.startsWith('| [') ? i : -1)).filter(i => i >= 0);
  if (idxTabela.length) {
    const pior = idxTabela.find(i => pesoSelo(linhas[i]) > peso);
    linhas.splice(pior ?? idxTabela.at(-1) + 1, 0, linha);
  } else {
    linhas.splice(3, 0, '| Skill | What it does | Cost | Rating |', '|---|---|---|---|', linha, '');
  }
  texto = linhas.join('\n');

  // Bloco <details>: antes do primeiro bloco com selo pior (ou no fim da seção)
  const blocos = [...texto.matchAll(/<details>[\s\S]*?<\/details>/g)];
  const alvo = blocos.find(b => pesoSelo(b[0].match(/\*\*Rating:\*\* ([^·]+)·/)?.[1] ?? '') > peso);
  if (alvo) texto = texto.slice(0, alvo.index) + a.card + '\n\n' + texto.slice(alvo.index);
  else texto = texto.replace(/\n*$/, '') + `\n\n${a.card}\n`;
  readme = readme.slice(0, ini) + texto + readme.slice(fim);
}
const erroReadme = aprovadas.length ? conferirReadme(readme) : null;
if (erroReadme) falhas.push(`The updated README failed the structure check (${erroReadme}). Nothing was published.`);
else if (aprovadas.length) writeFileSync(LOCAL ? `${OUT}/README.md` : 'README.md', readme);

// Antes de gravar: linhas da tabela e cards na mesma ordem, com o mesmo selo e repo, e sem nomes repetidos
// shortcut: sem testes unitários, esta checagem barra README corrompido; criar node --test se a lógica de inserção crescer.
function conferirReadme(md) {
  const nomes = [...md.matchAll(/^<summary><b>([^<]+)<\/b>/gm)].map(m => m[1]);
  const repetido = nomes.find((n, i) => nomes.indexOf(n) !== i);
  if (repetido) return `duplicate entry "${repetido}"`;
  for (const cat of categorias(md).keys()) {
    const { texto } = secao(md, cat);
    const linhas = texto.split('\n').filter(l => l.startsWith('| ['));
    const cards = texto.match(/<details>[\s\S]*?<\/details>/g) ?? [];
    if (linhas.length !== cards.length) return `${cat}: ${linhas.length} table rows, ${cards.length} entries`;
    for (const [i, l] of linhas.entries()) {
      const repo = l.match(/^\| \[[^\]]+\]\(https:\/\/github\.com\/([^)]+)\)/)?.[1].toLowerCase();
      const repoCard = cards[i].match(/\*\*Repository:\*\* \[[^\]]+\]\(https:\/\/github\.com\/([^)\s]+)\)/)?.[1].toLowerCase();
      const selo = ORDEM_SELO.find(x => l.endsWith(`| ${x} |`));
      if (!repo || repo !== repoCard || !cards[i].includes(`**Rating:** ${selo} ·`)) return `${cat}: row ${i + 1} does not match its entry`;
    }
  }
  return null;
}

// ---------- Corpo do PR e resumo (em inglês, como o README) ----------
const L = [];
L.push(`## 🆕 Weekly skills (${hoje})`, '', 'Suggestions from the weekly bot, already rated and placed in their category. Merging this pull request adds them to the README.', '');
if (falhas.length) L.push('### ⚠️ Problems', ...falhas.map(f => `- ${f}`), '');
L.push(`### ✅ Approved (${aprovadas.length})`);
aprovadas.forEach(a => L.push(`- ${SELOS[a.selo]} · **[${a.repo}](https://github.com/${a.repo})** → ${a.categoria} (${a.soma}/10): ${textoSimples(a.motivo)}` +
  (a.concorrente ? ` Overlaps with: ${textoSimples(a.concorrente)}.` : '') + (a.achados_medios ? ` Medium findings: ${textoSimples(a.achados_medios)}` : '')));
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
  cardsInvalidos.forEach(c => L.push(`- ${c.repo} (${c.soma}/10): ${textoSimples(c.erro)}`));
}
L.push('', `### ❌ Rejected in review (${rejeitadas.length})`);
rejeitadas.forEach(r => L.push(`- ${r.repo} (${r.soma}/10): ${textoSimples(r.motivo)}`));
const naoRevisados = cand.candidatos.filter(c => !vistos.has(c.repo)).map(c => c.repo);
if (naoRevisados.length) L.push('', `Not reviewed by Claude, back next week: ${naoRevisados.join(', ')}`);
L.push('', `### ⛔ Blocked by the security scan (${cand.bloqueados.length})`);
cand.bloqueados.forEach(b => L.push(`- ${b.repo}: ${b.achados.slice(0, 3).map(a => `${a.o_que} in \`${a.arquivo.replaceAll('`', '')}\``).join('; ')}`));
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
