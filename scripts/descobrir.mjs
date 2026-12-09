// Busca skills novas, filtra por métricas, faz varredura estática e gera dossiês.
// Nunca instala nem executa código dos repositórios encontrados.
// Uso: node scripts/descobrir.mjs [--sem-varredura]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { categorias, secao, textoSimples } from './readme.mjs';

// ---------- Ajuste aqui ----------
const MIN_STARS = 1000;         // e também...
const MIN_INSTALLS = 10_000;    // ...instalações no skills.sh (as duas são exigidas)
const MIN_INSTALLS_OFICIAL = 1000; // orgs confiáveis: dispensadas das estrelas e da idade
const MIN_AGE_DAYS = 21;
const MAX_IDLE_DAYS = 180;
const MAX_CANDIDATES = 10;
const HIST_DAYS = 30;            // rejeitadas e aprovadas voltam a ser avaliadas depois disso
// "Para você olhar": populares fora do skills.sh, só listados no PR (sem Claude, sem varredura)
const RADAR_MAX = 5;
const RADAR_STARS_TOPICO = 5000;  // tópico do GitHub: só estrelas, então régua maior...
const RADAR_IDADE_TOPICO = 90;    // ...e mais tempo de vida (estrela comprada aparece em repo novo)
const MARKETPLACE = 'anthropics/claude-plugins-official'; // marketplace oficial: estar lá já passou por revisão
const TERMS = ['frontend', 'design', 'testing', 'browser', 'security', 'refactor', 'database',
  'api', 'documentation', 'video', 'audio', 'marketing', 'obsidian', 'productivity'];
const TOPICS = ['claude-skills', 'agent-skills', 'claude-code-skills', 'claude-code-plugin'];
const TRUSTED_OWNERS = ['anthropics', 'vercel-labs', 'microsoft', 'cloudflare',
  'heygen-com', 'remotion-dev', 'obsidianmd', 'kepano'];
// Nomes de repo comuns demais para indicar cópia
const GENERIC_NAME = /^(awesome-.*|.*-)?(skills?|agents?|plugins?|prompts?|tools|kit|marketplace|cli|mcp|docs|toolkit)$/;
// ---------------------------------

const OUT = '.bot';
const DAY = 864e5;
const now = Date.now();
const SEM_VARREDURA = process.argv.includes('--sem-varredura');

let token = process.env.GITHUB_TOKEN;
if (!token) {
  try { token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim(); } catch {}
}
if (!token) { console.error('Defina GITHUB_TOKEN (ou faça gh auth login).'); process.exit(1); }
const ghHeaders = { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` };

const dormir = ms => new Promise(r => setTimeout(r, ms));

// skills.sh aceita 30 requisições por minuto: uma a cada 2,1 s, e espera o retry-after se receber 429
let ultimaChamada = 0;
async function skillsSh(q) {
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    const espera = ultimaChamada + 2100 - Date.now();
    if (espera > 0) await dormir(espera);
    ultimaChamada = Date.now();
    const r = await fetch(`https://skills.sh/api/search?q=${encodeURIComponent(q)}`);
    if (r.status === 429) { await dormir((Number(r.headers.get('retry-after')) || 60) * 1000); continue; }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const d = await r.json();
    if (!Array.isArray(d.skills)) throw new Error('formato inesperado da API do skills.sh');
    return d.skills;
  }
  throw new Error('limite de requisições do skills.sh');
}

async function getJson(url, opts = {}) {
  const r = await fetch(url, opts);
  if (!r.ok) throw new Error(`HTTP ${r.status} em ${url}`);
  return r.json();
}

const lev = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};

rmSync(OUT + '/dossies', { recursive: true, force: true });
mkdirSync(OUT + '/dossies', { recursive: true });

// ---------- 1. O que já está no README e no histórico ----------
const readme = readFileSync('README.md', 'utf8');
// Repos já no README: links do GitHub e repos citados nos comandos de instalação
const known = new Set([
  ...[...readme.matchAll(/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?=[)\s/`]|$)/gm)].map(m => `${m[1]}/${m[2]}`),
  ...[...readme.matchAll(/(?:skills(?:@[\w.]+)? add|marketplace add)\s+(?:https:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?(?=[\s`@]|$)/gm)].map(m => `${m[1]}/${m[2]}`),
].map(r => r.toLowerCase()));

const historico = existsSync(OUT + '/historico.json')
  ? JSON.parse(readFileSync(OUT + '/historico.json', 'utf8')) : {};
// O publicar grava pelo nome atual do GitHub; a fonte pode trazer o nome antigo
const pularPorHistorico = repo => {
  const h = historico[repo] ?? historico[meta.get(repo)?.nameWithOwner?.toLowerCase()];
  if (!h) return null;
  if (h.decisao === 'bloqueada') return `bloqueada em ${h.data}`;
  if ((now - Date.parse(h.data)) / DAY < HIST_DAYS) return `${h.decisao} em ${h.data}`;
  return null;
};

// ---------- 2. Fontes ----------
const found = new Map(); // repo -> { skills: Map(nome -> instalações), fontes:Set }
const add = (repo, fonte, skill, installs = 0) => {
  repo = repo.toLowerCase();
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return;
  const e = found.get(repo) ?? { skills: new Map(), fontes: new Set() };
  if (skill) e.skills.set(skill.toLowerCase(), Math.max(e.skills.get(skill.toLowerCase()) ?? 0, installs || 0));
  e.fontes.add(fonte);
  found.set(repo, e);
};
// Instalações do repo = soma das skills distintas (a mesma skill aparece em vários termos)
const instalacoes = e => [...e.skills.values()].reduce((x, y) => x + y, 0);
const erros = [];

for (const t of TERMS) {
  try {
    for (const s of await skillsSh(t)) add(s.source, 'skills.sh', s.name, s.installs);
  } catch (e) { erros.push(`skills.sh "${t}": ${e.message}`); }
}
// Sem o skills.sh não há contagem de instalações, e todo candidato cairia no filtro
if (erros.length === TERMS.length) { console.error(erros.join('\n')); process.exit(1); }
const desde = new Date(now - 365 * DAY).toISOString().slice(0, 10);
for (const t of TOPICS) {
  const q = encodeURIComponent(`topic:${t} stars:>=${MIN_STARS} created:>=${desde} fork:false archived:false`);
  try {
    const d = await getJson(`https://api.github.com/search/repositories?q=${q}&sort=stars&per_page=100`, { headers: ghHeaders });
    d.items.forEach(r => add(r.full_name, `tópico ${t}`));
  } catch (e) { erros.push(`tópico ${t}: ${e.message}`); }
}
try {
  const d = await getJson(`https://api.github.com/repos/${MARKETPLACE}/contents/.claude-plugin/marketplace.json`, { headers: ghHeaders });
  const m = JSON.parse(Buffer.from(d.content, 'base64').toString('utf8'));
  for (const p of m.plugins ?? []) {
    const src = JSON.stringify(p.source ?? '');
    const r = src.match(/github\.com\/([\w.-]+\/[\w.-]+?)(?:\.git)?"/) || src.match(/"repo":"([\w.-]+\/[\w.-]+)"/);
    if (r) add(r[1], 'marketplace oficial');
  }
} catch (e) { erros.push(`marketplace oficial: ${e.message}`); }
console.log(`${found.size} repositórios encontrados nas fontes`);

// ---------- 3. Metadados (GraphQL, 50 por vez) ----------
const meta = new Map();
const repos = [...new Set([...found.keys(), ...known])];
for (let i = 0; i < repos.length; i += 50) {
  const parte = repos.slice(i, i + 50);
  const q = parte.map((r, j) => {
    const [o, n] = r.split('/');
    return `r${j}: repository(owner: ${JSON.stringify(o)}, name: ${JSON.stringify(n)}) {
      nameWithOwner url description isFork isArchived isPrivate stargazerCount createdAt pushedAt
      licenseInfo { spdxId } }`;
  }).join('\n');
  const d = await getJson('https://api.github.com/graphql', {
    method: 'POST', headers: ghHeaders, body: JSON.stringify({ query: `{ ${q} }` }),
  });
  if (!d.data) erros.push(`GraphQL: ${d.errors?.[0]?.message ?? 'resposta sem dados'}`);
  parte.forEach((r, j) => { if (d.data?.[`r${j}`]) meta.set(r, d.data[`r${j}`]); });
}
// Repos que chegaram sem instalações (marketplace ou tópicos) podem estar no skills.sh sem ter
// aparecido nos termos de busca: consulta pelo nome do repo antes de classificar
// Só para quem passaria nos outros filtros, para caber no limite de requisições
const semInstalacoes = [...found].filter(([r, e]) => {
  const m = meta.get(r);
  if (!m || known.has(r) || instalacoes(e) > 0 || pularPorHistorico(r)) return false;
  const oficial = TRUSTED_OWNERS.includes(r.split('/')[0]);
  return !m.isFork && !m.isArchived && (now - Date.parse(m.pushedAt)) / DAY <= MAX_IDLE_DAYS
    && (oficial || m.stargazerCount >= MIN_STARS);
});
console.log(`Consultando o skills.sh para ${semInstalacoes.length} repos sem instalações...`);
for (const [r] of semInstalacoes) {
  const atual = meta.get(r)?.nameWithOwner?.toLowerCase() ?? r; // repos renomeados aparecem com o nome atual
  try {
    for (const s of await skillsSh(atual.split('/')[1])) if ([r, atual].includes(s.source?.toLowerCase())) add(r, 'skills.sh', s.name, s.installs);
  } catch (e) { erros.push(`skills.sh "${r}": ${e.message}`); }
}

// Repos renomeados ou transferidos: o nome atual também conta como "já no README"
for (const k of [...known]) { const n = meta.get(k)?.nameWithOwner?.toLowerCase(); if (n) known.add(n); }

// ---------- 4. Filtro ----------
const filtrados = [];   // { repo, motivos }
const copias = [];      // { repo, de }
const pulados = [];     // { repo, motivo }
let candidatos = [];
let radar = [];      // populares fora do skills.sh, só para listar no PR

// Cópias: mesmo nome de repo que outro bem mais popular, de outro dono.
// (Comparar nomes de skill gera ruído: repos gigantes têm skills com todos os nomes comuns.)
const stars = r => meta.get(r)?.stargazerCount ?? -1;
const original = {}; // nome do repo -> repo com mais estrelas
for (const r of [...known, ...found.keys()]) {
  const n = r.split('/')[1];
  if (meta.has(r) && (!original[n] || stars(r) > stars(original[n]))) original[n] = r;
}
const copiaDe = (full) => {
  const [owner, name] = full.split('/');
  const o = original[name];
  if (!GENERIC_NAME.test(name) && name.length > 3 && o && o.split('/')[0] !== owner && stars(o) >= 5 * Math.max(stars(full), 1)) return o;
  for (const k of known) { // dono com nome quase igual (ex.: vercel-labz)
    const [ko, kn] = k.split('/');
    const d = lev(owner, ko);
    if (d > 0 && d <= 2 && lev(name, kn) <= 2) return k;
  }
  return null;
};

for (const [full, e] of found) {
  if (known.has(full) || known.has(meta.get(full)?.nameWithOwner?.toLowerCase())) continue;
  const m = meta.get(full);
  if (!m || m.isPrivate) { filtrados.push({ repo: full, motivos: ['não encontrado no GitHub'] }); continue; }
  const [owner, name] = full.split('/');
  const oficial = TRUSTED_OWNERS.includes(owner);

  const h = pularPorHistorico(full);
  if (h) { pulados.push({ repo: m.nameWithOwner, motivo: h }); continue; }

  const de = copiaDe(full);
  if (de && !oficial) { copias.push({ repo: m.nameWithOwner, de }); continue; }

  const age = (now - Date.parse(m.createdAt)) / DAY;
  const idle = (now - Date.parse(m.pushedAt)) / DAY;
  const motivos = [];
  if (m.isFork) motivos.push('fork');
  if (m.isArchived) motivos.push('arquivado');
  if (!oficial && m.stargazerCount < MIN_STARS) motivos.push(`< ${MIN_STARS} estrelas`);
  if (instalacoes(e) < (oficial ? MIN_INSTALLS_OFICIAL : MIN_INSTALLS))
    motivos.push(`< ${(oficial ? MIN_INSTALLS_OFICIAL : MIN_INSTALLS).toLocaleString('pt-BR')} instalações no skills.sh`);
  if (!oficial && age < MIN_AGE_DAYS) motivos.push(`< ${MIN_AGE_DAYS} dias de vida`);
  if (idle > MAX_IDLE_DAYS) motivos.push(`parado há > ${MAX_IDLE_DAYS} dias`);
  // Só faltou o número de instalações porque o repo não está no skills.sh: vai para o radar se for bem popular
  const soFaltaInstalacao = motivos.length === 1 && motivos[0].includes('instalações') && instalacoes(e) === 0;
  const doMarketplace = e.fontes.has('marketplace oficial');
  if (soFaltaInstalacao && ((doMarketplace && m.stargazerCount >= MIN_STARS)
      || (m.stargazerCount >= RADAR_STARS_TOPICO && age >= RADAR_IDADE_TOPICO))) {
    radar.push({ repo: m.nameWithOwner, estrelas: m.stargazerCount, criado: m.createdAt.slice(0, 10), marketplace: doMarketplace,
      descricao: textoSimples(m.description).slice(0, 140) });
    continue;
  }
  if (motivos.length) { filtrados.push({ repo: m.nameWithOwner, motivos }); continue; }

  candidatos.push({
    repo: m.nameWithOwner, url: m.url, descricao: m.description ?? '',
    estrelas: m.stargazerCount, instalacoes: instalacoes(e), skills: [...e.skills.keys()],
    criado: m.createdAt.slice(0, 10), ultimo_push: m.pushedAt.slice(0, 10),
    licenca: m.licenseInfo?.spdxId ?? 'sem licença', oficial, fontes: [...e.fontes],
  });
}
candidatos.sort((a, b) => b.instalacoes - a.instalacoes || b.estrelas - a.estrelas);
// Marketplace oficial primeiro, depois por estrelas; o resto aparece nas próximas semanas
radar = radar.sort((a, b) => b.marketplace - a.marketplace || b.estrelas - a.estrelas).slice(0, RADAR_MAX);
const excedentes = candidatos.slice(MAX_CANDIDATES).map(c => c.repo);
candidatos = candidatos.slice(0, MAX_CANDIDATES);

// ---------- 5. Varredura e dossiês ----------
const bloqueados = [];
if (!SEM_VARREDURA) {
  const { varrer } = await import('./varredura.mjs');
  const base = join(process.env.RUNNER_TEMP || tmpdir(), 'skillshub-clones');
  rmSync(base, { recursive: true, force: true });
  mkdirSync(base, { recursive: true });
  candidatos = candidatos.filter(c => {
    const r = varrer(c, base, OUT + '/dossies');
    if (r.erro) erros.push(`${c.repo}: ${r.erro}`);
    if (r.bloqueado) bloqueados.push({ repo: c.repo, achados: r.achados.filter(a => a.nivel === 'alto') });
    return !r.erro && !r.bloqueado;
  });
  rmSync(base, { recursive: true, force: true });
}

// ---------- 6. Resultado ----------
// Exemplos antes do candidates.json: um exemplo sumido entra em erros
writeFileSync(OUT + '/resumo-readme.md', resumoReadme(readme));
writeFileSync(OUT + '/exemplos-cards.md', ['Web Design Guidelines', 'FFmpeg Skill'].map(t => card(readme, t)).join('\n\n---\n\n'));
const resultado = {
  gerado: new Date().toISOString(), candidatos, bloqueados, copias, pulados,
  excedentes, filtrados, radar, erros,
};
writeFileSync(OUT + '/candidates.json', JSON.stringify(resultado, null, 2));

const porMotivo = {};
filtrados.forEach(f => f.motivos.forEach(m => (porMotivo[m] = (porMotivo[m] ?? 0) + 1)));
console.log(`Filtrados: ${filtrados.length}`, porMotivo);
console.log(`Possíveis cópias: ${copias.length} | pulados pelo histórico: ${pulados.length} | excedentes: ${excedentes.length}`);
console.log(`Bloqueados: ${bloqueados.length} | para avaliar: ${candidatos.length} | para você olhar: ${radar.length}`);
if (erros.length) console.log('Erros:', erros);

// Linhas da "Visão geral" do README: nome, para quê e selo. Bem menor que o README inteiro.
function resumoReadme(md) {
  // Tabelas das categorias: "## Categoria" seguido das linhas "| [Nome](link) | O que faz | Custo | Selo |"
  const cats = [...categorias(md).keys()];
  const partes = cats.map(c => {
    const linhas = secao(md, c).texto.split('\n').filter(l => l.startsWith('| [')).map(l => l.replace(/\]\([^)]*\)/g, ']'));
    return `#### ${c}\n${linhas.join('\n') || '(none yet)'}`;
  });
  return '# Skills already in the README\n\n' + partes.join('\n\n') + '\n\n## Available categories\n' + cats.map(c => `- ${c}`).join('\n') + '\n';
}

// Um bloco <details> do README, pelo nome no <summary>
function card(md, nome) {
  const i = md.indexOf(`<summary><b>${nome}</b>`);
  if (i < 0) { erros.push(`exemplo "${nome}" não está mais no README: atualize os exemplos-cards`); return ''; }
  const ini = md.lastIndexOf('<details>', i);
  const fim = md.indexOf('</details>', i) + '</details>'.length;
  return md.slice(ini, fim).trim();
}
