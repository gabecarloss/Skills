// Confere a avaliação do Claude, insere os cards aprovados no README, escreve o pr-body
// e atualiza o histórico. Não usa IA nem segredos.
// Uso: node scripts/publicar.mjs [--local]   (--local grava .curadoria/README.md e não mexe no README)
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';

const MAX_APROVADAS = 3;
const NOTA_MINIMA = 10; // só entra com nota máxima nos 5 critérios
// Selos: o Claude propõe, o script limita. ⭐ exige adoção ampla e algum tempo de vida.
const SELOS = { recomendada: '⭐ **Recomendada**', util: '✅ **Útil conforme o caso**', pouco_avaliada: '🧪 **Pouco avaliada**' };
const EMOJI = { recomendada: '⭐', util: '✅', pouco_avaliada: '🧪' };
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
// Âncora do GitHub para um título
const ancora = t => t.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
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
  const erro = validarCard(a.card, c.repo) ?? validarExtras(a) ?? (TOKEN.test(JSON.stringify(a)) ? 'contém algo parecido com um token' : null);
  if (erro) { cardsInvalidos.push({ ...base, erro }); continue; }
  const nome = a.card.trim().split('\n')[0].slice(4).trim();
  let selo = SELOS[a.selo] ? a.selo : 'pouco_avaliada';
  const dias = (Date.now() - Date.parse(c.criado)) / 864e5;
  if (selo === 'recomendada' && (c.instalacoes < ESTRELA_MIN_INSTALACOES || !(dias >= ESTRELA_MIN_DIAS))) selo = 'util';
  // A linha de selo do card passa a refletir o selo final
  const card = a.card.trim().split('\n').map(l => /^(⭐|✅|🧪) \*\*[^*]+\*\* · 💰/.test(l) ? l.replace(/^(⭐|✅|🧪) \*\*[^*]+\*\*/, SELOS[selo]) : l).join('\n');
  aprovadas.push({ ...base, card, nome, selo, categoria: a.categoria, para_que: a.para_que.trim(), custo: a.custo.trim() });
}

aprovadas.sort((x, y) => y.soma - x.soma || y.estrelas - x.estrelas);
const excedentes = aprovadas.splice(MAX_APROVADAS);

function validarExtras(a) {
  if (!categorias.has(a.categoria)) return `categoria desconhecida: ${a.categoria}`;
  for (const [campo, v] of [['para_que', a.para_que], ['custo', a.custo]])
    if (!v?.trim() || v.length > 90 || /[|\n]|https?:/.test(v)) return `"${campo}" vazio, longo ou com caracteres proibidos`;
  const nome = a.card.trim().split('\n')[0].slice(4).trim();
  if (readme.includes(`\n### ${nome}\n`)) return `já existe um card chamado "${nome}"`;
  return null;
}

function validarCard(card, repo) {
  if (!card || card.length > 6000) return 'vazio ou longo demais';
  const linhas = card.trim().split('\n');
  if (!/^### \S/.test(linhas[0])) return 'não começa com "### Nome"';
  if (!linhas.some(l => /^(⭐|✅|🧪) \*\*[^*]+\*\* · 💰/.test(l))) return 'sem a linha de selo (⭐, ✅ ou 🧪)';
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

// ---------- README: card na seção da categoria e linha na tabela da Visão geral ----------
for (const a of aprovadas) {
  // Card: no fim da seção "## Categoria", antes do link do Índice (ou no lugar de "_Nenhuma ainda._")
  const ini = readme.indexOf(`\n## ${a.categoria}\n`);
  const fim = readme.indexOf('\n[↑ Índice](#índice)', ini);
  let secao = readme.slice(ini, fim);
  secao = secao.includes('\n_Nenhuma ainda._\n')
    ? secao.replace('\n_Nenhuma ainda._\n', `\n${a.card}\n`)
    : secao.replace(/\n*$/, '') + `\n\n${a.card}\n`;
  readme = readme.slice(0, ini) + secao + readme.slice(fim);

  // Linha na tabela da categoria, dentro da Visão geral (cria a tabela se não existir)
  const linha = `| [${a.nome}](#${ancora(a.nome)}) | ${a.para_que} | ${a.custo} | ${EMOJI[a.selo]} |`;
  const vgIni = readme.indexOf('\n## Visão geral\n');
  const vgFim = readme.indexOf('\n---\n', vgIni);
  let vg = readme.slice(vgIni, vgFim);
  const titulo = `#### ${categorias.get(a.categoria)} ${a.categoria}\n`;
  if (vg.includes(titulo)) {
    const t = vg.indexOf(titulo);
    const proxima = vg.indexOf('\n\n', t);
    const corte = proxima < 0 ? vg.length : proxima;
    vg = vg.slice(0, corte) + '\n' + linha + vg.slice(corte);
  } else {
    // Nova tabela antes da próxima categoria que já tem tabela, na ordem do Índice
    const ordem = [...categorias.keys()];
    const depois = ordem.slice(ordem.indexOf(a.categoria) + 1).map(c => `#### ${categorias.get(c)} ${c}\n`).find(h => vg.includes(h));
    const tabela = `${titulo}| Skill | Para quê | Custo | |\n|---|---|---|:---:|\n${linha}\n\n`;
    vg = depois ? vg.replace(depois, tabela + depois) : vg.replace(/\n*$/, '') + '\n\n' + tabela.trimEnd() + '\n';
  }
  readme = readme.slice(0, vgIni) + vg + readme.slice(vgFim);
}
if (aprovadas.length) writeFileSync(LOCAL ? `${OUT}/README.md` : 'README.md', readme);

// ---------- Corpo do PR e resumo ----------
const L = [];
L.push(`## 🆕 Skills da semana (${hoje})`, '', 'Sugestões do robô, já com selo e categoria. Ao aprovar este PR, elas entram no README.', '');
if (falhas.length) L.push('### ⚠️ Problemas', ...falhas.map(f => `- ${f}`), '');
L.push(`### ✅ Aprovadas (${aprovadas.length})`);
aprovadas.forEach(a => L.push(`- ${EMOJI[a.selo]} **[${a.repo}](https://github.com/${a.repo})** → ${a.categoria} (${a.soma}/10): ${a.motivo}` +
  (a.concorrente ? ` Concorre com: ${a.concorrente}.` : '') + (a.achados_medios ? ` Achados médios: ${a.achados_medios}` : '')));
if (!aprovadas.length) L.push('- nenhuma');
if (excedentes.length) L.push('', `Passaram no corte, mas ficaram para a próxima semana (limite de ${MAX_APROVADAS}): ${excedentes.map(e => e.repo).join(', ')}`);
const radar = cand.radar ?? [];
if (radar.length) {
  L.push('', `### 👀 Para você olhar (${radar.length})`,
    'Populares, mas fora do skills.sh: não há número de instalações para confirmar o uso. O robô não avaliou nem varreu estes repositórios. Confira antes de adicionar à mão.');
  radar.forEach(r => L.push(`- [${r.repo}](https://github.com/${r.repo}): ★${r.estrelas.toLocaleString('pt-BR')}, desde ${r.criado}, ${r.marketplace ? 'no marketplace oficial da Anthropic' : 'tópico do GitHub'}. ${r.descricao ? `"${r.descricao}"` : ''}`));
}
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
// O radar só conta como visto se for para um PR (sem aprovadas não há PR, e ele aparece de novo)
if (aprovadas.length) radar.forEach(r => (historico[r.repo.toLowerCase()] = { decisao: 'radar', data: hoje, motivo: 'listado em Para você olhar' }));
if (!LOCAL) writeFileSync(`${OUT}/historico.json`, JSON.stringify(historico, null, 2) + '\n'); // teste local não grava

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, corpo);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `abrir_pr=${aprovadas.length > 0}\ndata=${hoje}\n`);
console.log(`${aprovadas.length} aprovadas, ${rejeitadas.length} rejeitadas, ${cand.bloqueados.length} bloqueadas.`);
if (falhas.length) { console.error(falhas.join('\n')); process.exit(1); }
