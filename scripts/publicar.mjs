// Confere a avaliação do Claude, insere os cards aprovados no README, escreve o pr-body
// e atualiza o histórico. Não usa IA nem segredos.
// Uso: node scripts/publicar.mjs [--local]   (--local grava .curadoria/README.md e não mexe no README)
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';

const MAX_APROVADAS = 5;
const NOTA_MINIMA = 8;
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
const TOKEN = /sk-ant-[\w-]{10,}|\bgh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|[A-Za-z0-9+/]{80,}={0,2}/;

const aprovadas = [];
const rejeitadas = [];
const cardsInvalidos = []; // aprovadas cujo card falhou só no formato: não entram no histórico
const falhas = [];

if (cand.candidatos.length && (!res || res.is_error || !res.structured_output)) {
  falhas.push(`A avaliação do Claude falhou (${res?.subtype ?? 'sem resultado'}). Nada foi publicado.`);
}

for (const a of res?.structured_output?.candidatos ?? []) {
  const c = cand.candidatos.find(x => x.repo.toLowerCase() === a.repo.toLowerCase());
  if (!c) { falhas.push(`O Claude citou um repo que não estava entre os candidatos: ${a.repo}`); continue; }
  const dossie = norm(readFileSync(`${OUT}/dossies/${c.repo.replace('/', '__')}.md`, 'utf8'));

  // Trecho que não existe no dossiê (ou no resumo do README, para "não duplica") zera a nota
  const avisos = [];
  for (const k of a.criterios) {
    const t = norm(k.trecho ?? '');
    const achou = t.length >= 10 && (dossie.includes(t) || (k.criterio === 'nao_duplica' && norm(resumoReadme).includes(t)));
    if (!achou && k.nota > 0) { avisos.push(`trecho de "${k.criterio}" não encontrado no dossiê`); k.nota = 0; }
  }
  const notas = a.criterios.map(k => k.nota);
  const soma = notas.reduce((x, y) => x + y, 0);
  const base = { repo: c.repo, soma, notas, motivo: a.motivo, concorrente: a.concorrente, achados_medios: a.achados_medios, estrelas: c.estrelas };

  if (a.decisao !== 'aprovada') { rejeitadas.push(base); continue; }
  if (notas.includes(0) || soma < NOTA_MINIMA) {
    rejeitadas.push({ ...base, motivo: `não passou no corte (${soma}/10${notas.includes(0) ? ', com nota zero' : ''})${avisos.length ? ': ' + avisos.join('; ') : ''}. ${a.motivo}` });
    continue;
  }
  const erro = validarCard(a.card, c.repo) ?? (TOKEN.test(JSON.stringify(a)) ? 'contém algo parecido com um token' : null);
  if (erro) { cardsInvalidos.push({ ...base, erro }); continue; }
  aprovadas.push({ ...base, card: a.card.trim() });
}

aprovadas.sort((x, y) => y.soma - x.soma || y.estrelas - x.estrelas);
const excedentes = aprovadas.splice(MAX_APROVADAS);

function validarCard(card, repo) {
  if (!card || card.length > 6000) return 'vazio ou longo demais';
  const linhas = card.trim().split('\n');
  if (!/^### \S/.test(linhas[0])) return 'não começa com "### Nome"';
  if (!linhas.some(l => l.startsWith('🧪 **Pouco avaliada** · 💰'))) return 'sem a linha de selo 🧪';
  for (const parte of ['**O que faz:**', '**Quando usar:**', '**Instalar'])
    if (!card.includes(parte)) return `sem "${parte}"`;
  if (/^#{1,2} /m.test(card.replace(/```[\s\S]*?```/g, ''))) return 'tem título de seção (# ou ##) fora de bloco de código';
  const ultima = linhas.at(-1);
  const m = ultima.match(/^🔗 \[([^\]]+)\]\(https:\/\/github\.com\/([^)\s]+)\)/);
  if (!m || m[2].toLowerCase() !== repo.toLowerCase()) return `a última linha não é o link 🔗 para ${repo}`;
  const repoUrl = `https://github.com/${repo.toLowerCase()}`;
  for (const [url] of card.matchAll(/https?:\/\/[^\s)`'"<>]+/g)) {
    const u = url.toLowerCase().replace(/\.git$/, '');
    if (!(u === repoUrl || u.startsWith(repoUrl + '/') || u.startsWith('https://skills.sh/')))
      return `link não permitido: ${url}`;
  }
  return null;
}

// ---------- README ----------
let readme = readFileSync('README.md', 'utf8');
if (aprovadas.length) {
  const cards = aprovadas.map(a => a.card).join('\n\n');
  if (readme.includes('\n## Em avaliação\n')) {
    const ini = readme.indexOf('\n## Em avaliação\n');
    const fim = readme.indexOf('\n[↑ Índice](#índice)', ini);
    readme = readme.slice(0, fim) + '\n' + cards + '\n' + readme.slice(fim);
  } else {
    const secao = `## Em avaliação

> [!NOTE]
> Sugestões do robô semanal que ainda não testei. Teste antes de usar.

${cards}

[↑ Índice](#índice)

---

`;
    readme = readme.replace('\n## Segurança\n', '\n' + secao + '## Segurança\n');
    readme = readme.replace('   - [🔒 Segurança](#segurança)', '   - [🆕 Em avaliação](#em-avaliação)\n   - [🔒 Segurança](#segurança)');
  }
  writeFileSync(LOCAL ? `${OUT}/README.md` : 'README.md', readme);
}

// ---------- Corpo do PR e resumo ----------
const L = [];
L.push(`## 🆕 Skills da semana (${hoje})`, '', 'Sugestões do robô. Nada entra sem a sua revisão: teste cada skill antes de trocar o selo 🧪.', '');
if (falhas.length) L.push('### ⚠️ Problemas', ...falhas.map(f => `- ${f}`), '');
L.push(`### ✅ Aprovadas (${aprovadas.length})`);
aprovadas.forEach(a => L.push(`- **[${a.repo}](https://github.com/${a.repo})** (${a.soma}/10: ${a.notas.join('·')}): ${a.motivo}` +
  (a.concorrente ? ` Concorre com: ${a.concorrente}.` : '') + (a.achados_medios ? ` Achados médios: ${a.achados_medios}` : '')));
if (!aprovadas.length) L.push('- nenhuma');
if (excedentes.length) L.push('', `Passaram no corte, mas ficaram para a próxima semana (limite de ${MAX_APROVADAS}): ${excedentes.map(e => e.repo).join(', ')}`);
if (cardsInvalidos.length) {
  L.push('', `### ⚠️ Aprovadas, mas com card fora do formato (${cardsInvalidos.length})`, 'Voltam a ser avaliadas na próxima semana.');
  cardsInvalidos.forEach(c => L.push(`- ${c.repo} (${c.soma}/10): ${c.erro}`));
}
L.push('', `### ❌ Rejeitadas na avaliação (${rejeitadas.length})`);
rejeitadas.forEach(r => L.push(`- ${r.repo} (${r.soma}/10): ${r.motivo}`));
L.push('', `### ⛔ Bloqueadas pela varredura (${cand.bloqueados.length})`);
cand.bloqueados.forEach(b => L.push(`- ${b.repo}: ${b.achados.slice(0, 3).map(a => `${a.o_que} em \`${a.arquivo}\``).join('; ')}`));
L.push('', `### 🔁 Possíveis cópias (${cand.copias.length})`);
cand.copias.forEach(c => L.push(`- ${c.repo} → parece cópia de ${c.de}`));
L.push('', `**Filtradas por métrica:** ${cand.filtrados.length} · **Puladas pelo histórico:** ${cand.pulados.length} · **Na fila para as próximas semanas:** ${cand.excedentes.length}`);
if (res?.total_cost_usd != null) L.push('', `<sub>Avaliação: ${res.num_turns} turnos, US$ ${res.total_cost_usd.toFixed(2)} em preço de API (no plano, conta como uso).</sub>`);
if (cand.erros?.length) L.push('', '<details><summary>Erros nas fontes</summary>', '', ...cand.erros.map(e => `- ${e}`), '', '</details>');
const corpo = L.join('\n') + '\n';
if (TOKEN.test(corpo)) { console.error('O corpo do PR contém algo parecido com um token. Nada foi publicado.'); process.exit(1); }
writeFileSync(`${OUT}/pr-body.md`, corpo);

// ---------- Histórico ----------
aprovadas.forEach(a => (historico[a.repo.toLowerCase()] = { decisao: 'aprovada', data: hoje, motivo: a.motivo }));
rejeitadas.forEach(r => (historico[r.repo.toLowerCase()] = { decisao: 'rejeitada', data: hoje, motivo: r.motivo }));
cand.bloqueados.forEach(b => (historico[b.repo.toLowerCase()] = { decisao: 'bloqueada', data: hoje, motivo: b.achados[0]?.o_que ?? '' }));
if (!LOCAL) writeFileSync(`${OUT}/historico.json`, JSON.stringify(historico, null, 2) + '\n'); // teste local não grava

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, corpo);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `abrir_pr=${aprovadas.length > 0}\ndata=${hoje}\n`);
console.log(`${aprovadas.length} aprovadas, ${rejeitadas.length} rejeitadas, ${cand.bloqueados.length} bloqueadas.`);
if (falhas.length) { console.error(falhas.join('\n')); process.exit(1); }
